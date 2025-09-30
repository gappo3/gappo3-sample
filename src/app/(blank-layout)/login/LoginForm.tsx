/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form, Input, Button } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';

interface Props {
    loading: boolean;
    onFinish: (values: any) => void;
    dark: boolean;
    form: any;
}

export default function LoginForm({ loading, onFinish, dark, form }: Props) {
    return (
        <Form
            form={form}
            name="login"
            onFinish={onFinish}
            layout="vertical"
            size="large"
        >
            <Form.Item
                label={<span style={{ color: dark ? '#fff' : 'rgba(0,0,0,0.85)' }}>ชื่อผู้ใช้</span>}
                name="username"
                rules={[{ required: true, message: 'กรุณากรอกชื่อผู้ใช้!' }]}
            >
                <Input
                    className="login-input"
                    prefix={<UserOutlined style={{ color: dark ? '#8c8c8c' : '#bfbfbf' }} />}
                    placeholder="กรอกชื่อผู้ใช้"
                />
            </Form.Item>
            <Form.Item
                label={<span style={{ color: dark ? '#fff' : 'rgba(0,0,0,0.85)' }}>รหัสผ่าน</span>}
                name="password"
                rules={[{ required: true, message: 'กรุณากรอกรหัสผ่าน!' }]}
            >
                <Input.Password
                    className="login-input"
                    prefix={<LockOutlined style={{ color: dark ? '#8c8c8c' : '#bfbfbf' }} />}
                    placeholder="กรอกรหัสผ่าน"
                />
            </Form.Item>
            <Form.Item style={{ marginBottom: 16 }}>
                <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    style={{ width: '100%', height: '48px', fontSize: '16px', fontWeight: 'bold', borderRadius: '8px' }}
                >
                    {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
                </Button>
            </Form.Item>
        </Form>
    );
}