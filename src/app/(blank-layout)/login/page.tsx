/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { useState, useEffect } from 'react';
import { Card, Typography, message, Divider, Spin, Form } from 'antd';
import { useRouter } from 'next/navigation';
import useAxiosInstance from '@/hooks/useAxiosInstance';
import useLoginTheme from './useLoginTheme';
import LoginForm from './LoginForm';

const { Title, Text } = Typography;

export default function LoginPage() {
    const [loading, setLoading] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [form] = Form.useForm();
    const router = useRouter();
    const api = useAxiosInstance();
    const dark = useLoginTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (token && isLoggedIn === 'true') router.push('/iam48/lives');
    }, [router, mounted]);

    if (!mounted) {
        return (
            <div style={{
                display: 'flex', flexDirection: 'column', justifyContent: 'center',
                alignItems: 'center', height: '100vh', width: '100%', background: 'transparent'
            }}>
                <Spin size="default" style={{ fontSize: '24px' }} />
            </div>
        );
    }

    const onFinish = async (values: any) => {
        setLoading(true);
        try {
            const response = await api.post('/auth/signin', {
                username: values.username,
                password: values.password
            });
            if (response.data.success) {
                const { user, accessToken } = response.data;
                localStorage.setItem('authToken', accessToken);
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('user', JSON.stringify({
                    id: user.id, username: user.username, email: user.email, role: user.role, loginTime: new Date().toISOString()
                }));
                message.success('เข้าสู่ระบบสำเร็จ!');
                setTimeout(() => router.push('/iam48/lives'), 1000);
            } else {
                message.error(response.data.message || 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
            }
        } catch (error: any) {
            if (error.response?.status === 401) {
                message.error('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
            } else if (error.response?.status === 404) {
                message.error('ไม่พบผู้ใช้ในระบบ');
            } else if (error.response?.status >= 500) {
                message.error('เซิร์ฟเวอร์ขัดข้อง กรุณาลองใหม่อีกครั้ง');
            } else {
                message.error(error.response?.data?.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ width: '100%', maxWidth: 400 }}>
            <Card
                style={{
                    background: dark ? 'rgba(31, 31, 31, 0.9)' : 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(15px)',
                    borderRadius: '16px',
                    boxShadow: dark ? '0 8px 32px rgba(0, 0, 0, 0.8)' : '0 8px 32px rgba(0, 0, 0, 0.1)',
                    border: dark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(255, 255, 255, 0.2)'
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: 32 }}>
                    <Title level={2} style={{ margin: 0, color: dark ? '#fff' : '#1a1a1a' }}>เข้าสู่ระบบ</Title>
                    <Text type="secondary" style={{ fontSize: '16px', color: dark ? '#b8b8b8' : 'rgba(0,0,0,0.45)' }}>
                        กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบ
                    </Text>
                </div>
                <LoginForm loading={loading} onFinish={onFinish} dark={!!dark} form={form} />
                <Divider style={{ borderColor: dark ? 'rgba(255,255,255,0.1)' : '#f0f0f0' }} />
                <div style={{ textAlign: 'center' }}>
                    <Text type="secondary" style={{ fontSize: '12px', color: dark ? '#595959' : 'rgba(0,0,0,0.45)' }}>
                        © 2025
                    </Text>
                </div>
            </Card>
        </div>
    );
}