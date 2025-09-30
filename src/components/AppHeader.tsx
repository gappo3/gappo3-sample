/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Layout, Typography, Menu, MenuProps, Switch, Dropdown, Avatar, Space } from "antd";
import { DownOutlined, HomeOutlined, LogoutOutlined, UserOutlined } from "@ant-design/icons";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { colors } from "@/constants";

const { Header } = Layout;
const { Text } = Typography;

type MenuItem = Required<MenuProps>['items'][number];

interface AppHeaderProps {
    dark: boolean | null;
    setDark: (val: boolean) => void;
    user: any;
    setUser: (val: any) => void;
}

export default function AppHeader({ dark, setDark, user, setUser }: AppHeaderProps) {
    const router = useRouter();
    const pathname = usePathname();

    const handleThemeToggle = (checked: boolean) => {
        setDark(checked);
        try {
            const value = checked ? 'dark' : 'light';
            localStorage.setItem('theme', value);
            document.documentElement.setAttribute('data-theme', value);
            window.dispatchEvent(new CustomEvent('themeChange', { detail: { dark: checked } }));
            try {
                window.dispatchEvent(new StorageEvent('storage', {
                    key: 'theme',
                    newValue: value,
                    oldValue: !checked ? 'dark' : 'light'
                }));
            } catch { }
        } catch (e) {
            console.error('Failed to persist theme:', e);
        }
    };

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

    const menuItems: MenuProps['items'] = [
        getItem(
            <Link href="/">Home</Link>,
            '/',
            <HomeOutlined />
        ),
        getItem(
            <Link href="/about">About</Link>,
            '/about',
            <UserOutlined />
        ),
    ];

    const getSelectedKey = () => {
        if (pathname === '/') return ['/'];
        if (pathname.includes('/about')) return ['/about'];
        return ['/'];
    };

    const handleLogout = () => {
        setUser(null);
        router.push('/login');
    };

    const userMenuItems: MenuProps['items'] = [
        {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: 'ออกจากระบบ',
            onClick: handleLogout,
        },
    ];

    return (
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
            <Link href="/">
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
                        {process.env.NEXT_PUBLIC_HEADER_TITLE}
                    </Text>
                </div>
            </Link>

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
                        onChange={handleThemeToggle}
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
                                {user ? user.username : <span style={{ color: dark ? '#aaa' : '#666' }}>Guest</span>}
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
    );
}