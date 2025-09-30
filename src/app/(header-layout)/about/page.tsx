"use client";
import React from "react";
import { Card, Typography, Row, Col, Avatar, Button, Space } from "antd";
import { UserOutlined } from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

export default function AboutPage() {
    return (
        <div style={{ padding: 24 }}>
            <Card variant="borderless" style={{ maxWidth: 1000, margin: "0 auto" }}>
                <Row gutter={[24, 24]} align="middle">
                    <Col xs={24} md={12}>
                        <Title level={2} style={{ marginBottom: 8 }}>
                            About {process.env.NEXT_PUBLIC_NAME}
                        </Title>
                        <Paragraph style={{ fontSize: 16, color: "#444" }}>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus placeat, in laboriosam quo obcaecati tenetur? Expedita, excepturi! Corrupti, ex odio asperiores quo neque temporibus eius enim, delectus veniam assumenda ipsum!
                        </Paragraph>
                        <Paragraph>
                            <Text strong>Mission:</Text> Lorem ipsum dolor sit amet consectetur
                        </Paragraph>
                        <Space style={{ marginTop: 12 }}>
                            <Button type="primary" href="/">Home</Button>
                            <Button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}>
                                Contact
                            </Button>
                        </Space>
                    </Col>
                </Row>
            </Card>
        </div>
    );
}