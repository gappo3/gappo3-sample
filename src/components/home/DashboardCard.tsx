import React from "react";
import { Card } from "antd";
import { colors } from "@/constants";

interface Props {
    title?: React.ReactNode;
    extra?: React.ReactNode;
    children?: React.ReactNode;
    style?: React.CSSProperties;
    bordered?: boolean;
}

export default function DashboardCard({
    title,
    extra,
    children,
    style,
    bordered = false,
}: Props) {
    const titleNode = title ? (
        <div style={{ fontWeight: 600 }}>
            <span
                style={{
                    background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    color: colors.primary,
                    display: "inline-block",
                }}
            >
                {title}
            </span>
        </div>
    ) : undefined;

    return (
        <Card
            title={titleNode}
            extra={extra}
            variant={bordered ? "borderless" : "outlined"}
            style={{
                marginBottom: 16,
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                borderRadius: 8,
                ...style,
            }}
        >
            {children}
        </Card>
    );
}