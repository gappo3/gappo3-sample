"use client"

import { Layout, Menu, Switch, Typography, message, Avatar, Dropdown, Space, Spin } from 'antd';
import { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from "next/link";
import {
  UserOutlined,
  VideoCameraOutlined,
  LogoutOutlined,
  DownOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { colors } from "@/constants";

const { Header, Content, Footer } = Layout;
const { Text } = Typography;

type MenuItem = Required<MenuProps>['items'][number];

const getItem = (
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  type?: 'group'
): MenuItem => {
  return {
    key,
    icon,
    children,
    label,
    type
  } as MenuItem;
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [dark, setDark] = useState<boolean | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [user, setUser] = useState<any>(null);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Check if token is expired
  const isTokenExpired = (token: string): boolean => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp < currentTime;
    } catch (error) {
      console.error('Error decoding token:', error);
      return true; // If can't decode, consider expired
    }
  };

  // Clear auth data
  const clearAuthData = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
  };

  // Check authentication with token validation
  const checkAuth = useCallback(() => {
    const authToken = localStorage.getItem('authToken');
    const loginStatus = localStorage.getItem('isLoggedIn');
    const userData = localStorage.getItem('user');

    if (!loginStatus || loginStatus !== 'true' || !authToken) {
      console.log('No valid auth data found');
      router.push('/login');
      return false;
    }

    // Check if token is expired
    if (isTokenExpired(authToken)) {
      console.log('Token expired, redirecting to login');
      message.warning('Session expired. Please login again.');
      clearAuthData();
      router.push('/login');
      return false;
    }

    // Set user data if token is valid
    if (userData) {
      try {
        setUser(JSON.parse(userData));
        return true;
      } catch (error) {
        console.error('Error parsing user data:', error);
        clearAuthData();
        router.push('/login');
        return false;
      }
    }

    return false;
  }, [router]);

  useEffect(() => {
    setMounted(true);

    // Set theme from localStorage
    const savedTheme = localStorage.getItem('theme');
    setDark(savedTheme === 'dark');

    // Check authentication on mount
    checkAuth();

    // Set up interval to check token expiration every minute
    const tokenCheckInterval = setInterval(() => {
      const authToken = localStorage.getItem('authToken');
      if (authToken && isTokenExpired(authToken)) {
        console.log('Token expired during session');
        message.warning('Your session has expired. Please login again.');
        clearAuthData();
        setUser(null);
        router.push('/login');
      }
    }, 60000); // Check every minute

    // Listen for theme changes
    const handleThemeChange = () => {
      const newTheme = localStorage.getItem('theme');
      setDark(newTheme === 'dark');
    };

    // Listen for auth changes across tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'theme') {
        setDark(e.newValue === 'dark');
      }

      if (e.key === 'authToken' && e.newValue === null) {
        // Token was removed in another tab
        setUser(null);
        router.push('/login');
      }

      if (e.key === 'isLoggedIn' && e.newValue !== 'true') {
        // User logged out in another tab
        setUser(null);
        router.push('/login');
      }
    };

    window.addEventListener('themeChange', handleThemeChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      clearInterval(tokenCheckInterval);
      window.removeEventListener('themeChange', handleThemeChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [router, checkAuth]);

  const handleThemeChange = (newDark: boolean) => {
    setDark(newDark);
    localStorage.setItem('theme', newDark ? 'dark' : 'light');
    window.dispatchEvent(new CustomEvent('themeChange', {
      detail: { dark: newDark }
    }));
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'theme',
      newValue: newDark ? 'dark' : 'light',
      oldValue: !newDark ? 'dark' : 'light'
    }));
  };

  const handleLogout = () => {
    clearAuthData();
    setUser(null);
    message.success('ออกจากระบบเรียบร้อยแล้ว');
    router.push('/login');
  };

  // User dropdown menu
  const userMenuItems: MenuProps['items'] = [
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'ออกจากระบบ',
      onClick: handleLogout,
    },
  ];

  // Main navigation items
  const menuItems: MenuProps['items'] = [
    getItem('IAM48', 'iam48', <UserOutlined />, [
      getItem(
        <Link href="/iam48/lives">Live Streaming</Link>,
        '/iam48/lives',
        <VideoCameraOutlined />
      ),
    ]),
  ];

  // Get current selected key based on pathname
  const getSelectedKey = () => {
    if (pathname === '/') return ['/'];
    if (pathname.includes('/iam48/lives')) return ['/iam48/lives'];
    if (pathname.includes('/iam48/playback')) return ['/iam48/playback'];
    return ['/'];
  };

  // Don't render until mounted to avoid hydration issues
  if (!mounted || !user) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: dark ? '#0f1419' : '#f5f5f5',
        transition: 'background 0.3s ease'
      }}>
        <div style={{ textAlign: 'center' }}>
          <Spin
            size="default"
            style={{
              fontSize: '24px'
            }}
          />
          <div style={{
            marginTop: '16px',
            color: dark ? '#fff' : '#666',
            fontSize: '14px'
          }}>
            Checking authentication...
          </div>
        </div>
      </div>
    );
  }

  return (
    <Layout style={{
      minHeight: '100vh',
      background: dark ? '#0f1419' : '#f5f5f5',
      transition: 'background 0.3s ease'
    }}>
      <Header style={{
        display: 'flex',
        padding: '0 24px',
        background: dark ? '#1f1f1f' : '#fff',
        borderBottom: `1px solid ${dark ? '#434343' : '#f0f0f0'}`,
        boxShadow: dark ?
          '0 2px 8px rgba(0, 0, 0, 0.3)' :
          '0 2px 8px rgba(0, 0, 0, 0.06)',
        transition: 'all 0.3s ease',
        alignItems: 'center',
        height: '64px'
      }}>
        {/* Logo */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginRight: '12px',
          minWidth: '90px'
        }}>
          <Text style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: dark ? '#fff' : '#000',
            background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            transition: 'color 0.3s ease'
          }}>
            Aidolog
          </Text>
        </div>

        {/* Navigation Menu */}
        <Menu
          mode="horizontal"
          selectedKeys={getSelectedKey()}
          items={menuItems}
          style={{
            flex: 1,
            background: dark ? '#1f1f1f' : '#fff',
            border: 'none',
            transition: 'all 0.3s ease'
          }}
          theme={dark ? 'dark' : 'light'}
        />

        {/* Right Side Controls */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          minWidth: '300px',
          justifyContent: 'flex-end'
        }}>
          {/* Theme Switch */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '4px 12px',
            transition: 'all 0.3s ease'
          }}>
            <span style={{ fontSize: '14px' }}>{dark ? '🌙' : '☀️'}</span>
            <Switch
              checked={!!dark}
              onChange={handleThemeChange}
              size="small"
              style={{
                background: dark ? colors.primary : '#f0f0f0'
              }}
            />
          </div>

          {/* User Profile Dropdown */}
          <Dropdown
            menu={{ items: userMenuItems }}
            trigger={['click']}
            placement="bottomRight"
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}>
              <Avatar
                size="small"
                icon={<UserOutlined />}
                style={{
                  background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
                  border: 'none'
                }}
              />
              <Space size={4}>
                <Text style={{
                  color: dark ? '#fff' : '#000',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  {user.username}
                </Text>
                <DownOutlined style={{
                  fontSize: '10px',
                  color: dark ? '#aaa' : '#666'
                }} />
              </Space>
            </div>
          </Dropdown>
        </div>
      </Header>

      <Content style={{
        margin: '24px',
        background: dark ? '#1f1f1f' : '#fff',
        color: dark ? '#fff' : '#000',
        borderRadius: '12px',
        padding: '32px',
        boxShadow: dark ?
          '0 4px 12px rgba(0, 0, 0, 0.3)' :
          '0 4px 12px rgba(0, 0, 0, 0.06)',
        transition: 'all 0.3s ease'
      }}>
        {children}
      </Content>

      <Footer style={{
        textAlign: 'center',
        color: dark ? '#aaa' : '#666',
        background: dark ? '#0f1419' : '#f5f5f5',
        borderTop: `1px solid ${dark ? '#434343' : '#f0f0f0'}`,
        transition: 'all 0.3s ease',
        padding: '16px 50px'
      }}>
        <Space split={<span style={{ color: dark ? '#434343' : '#d9d9d9' }}>|</span>}>
          <Text style={{
            color: dark ? '#aaa' : '#666',
            fontSize: '12px',
            transition: 'color 0.3s ease'
          }}>
            © 2025 aidolog.space
          </Text>
          <Text style={{
            color: dark ? '#aaa' : '#666',
            fontSize: '12px',
            transition: 'color 0.3s ease'
          }}>
            All rights reserved
          </Text>
          <Text style={{
            color: dark ? '#aaa' : '#666',
            fontSize: '12px',
            transition: 'color 0.3s ease'
          }}>
            v1.0.0
          </Text>
        </Space>
      </Footer>
    </Layout>
  );
}