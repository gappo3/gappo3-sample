"use client"

import { Layout, FloatButton } from 'antd';
import { useState, useEffect } from 'react';
import { BulbFilled, BulbOutlined } from "@ant-design/icons";

const { Content } = Layout;

export default function BlankLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    setDark(savedTheme === 'dark');
  }, []);

  const handleThemeChange = (newDark: boolean) => {
    setDark(newDark);
    localStorage.setItem('theme', newDark ? 'dark' : 'light');

    // ส่ง custom event ให้ components อื่นๆ ฟัง
    window.dispatchEvent(new CustomEvent('themeChange', {
      detail: { dark: newDark }
    }));

    // ส่ง storage event สำหรับ cross-tab communication
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'theme',
      newValue: newDark ? 'dark' : 'light',
      oldValue: !newDark ? 'dark' : 'light'
    }));
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: dark ?
            'linear-gradient(135deg, #0f1419 0%, #1a1a1a 50%, #0f1419 100%)' :
            'linear-gradient(135deg, #fff 0%, #fff 100%)',
          padding: '20px',
          position: 'relative'
        }}
      >
        {children}

        {/* Floating Dark Mode Button */}
        <FloatButton
          icon={dark ? <BulbFilled style={{ color: '#fadb14' }} /> : <BulbOutlined />}
          tooltip={dark ? 'เปลี่ยนเป็น Light Mode' : 'เปลี่ยนเป็น Dark Mode'}
          onClick={() => handleThemeChange(!dark)}
          style={{
            position: 'fixed',
            top: 24,
            right: 24,
            backgroundColor: dark ? 'rgba(31, 31, 31, 0.8)' : 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            border: dark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.1)',
            boxShadow: dark ?
              '0 8px 32px rgba(0, 0, 0, 0.5)' :
              '0 8px 32px rgba(0, 0, 0, 0.1)'
          }}
        />
      </Content>
    </Layout>
  );
}