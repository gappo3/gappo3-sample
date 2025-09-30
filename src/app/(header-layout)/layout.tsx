"use client"

import '@ant-design/v5-patch-for-react-19';
import { Geist, Geist_Mono } from "next/font/google";
import { useState, useEffect } from "react";
import { ConfigProvider, theme as antdTheme, Layout, Typography, Space } from 'antd';
import AppHeader from "@/components/AppHeader";
import dayjs from "dayjs";
import { colors } from "@/constants";
import Script from "next/script";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const { Content, Footer } = Layout;
const { Text } = Typography;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const [dark, setDark] = useState<boolean | null>(null);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        setDark(savedTheme === 'dark');
    }, []);

    return (
        <Layout style={{
            minHeight: '100vh',
            background: dark ? '#0f1419' : '#f5f5f5',
            transition: 'background 0.3s ease'
        }}>
            <AppHeader dark={dark} setDark={setDark} user={user} setUser={setUser} />

            <Content style={{
                // margin: '24px',
                // background: dark ? '#1f1f1f' : '#fff',
                // color: dark ? '#fff' : '#000',
                // borderRadius: '12px',
                // padding: '32px',
                // boxShadow: dark ?
                //     '0 4px 12px rgba(0, 0, 0, 0.3)' :
                //     '0 4px 12px rgba(0, 0, 0, 0.06)',
                // transition: 'all 0.3s ease'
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
                        © {dayjs().year()} {process.env.NEXT_PUBLIC_NAME}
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
                        v{process.env.NEXT_PUBLIC_VERSION || '1.0.0'}
                    </Text>
                </Space>
            </Footer>
        </Layout>
    );
}