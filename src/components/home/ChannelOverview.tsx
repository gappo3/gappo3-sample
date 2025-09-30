"use client";
import React, { useEffect, useState } from "react";
import { Row, Col, Typography, Spin, Alert, Avatar } from "antd";
import usePublicAxios from "@/hooks/usePublicAxiosInstance"; // ถ้า path ต่างให้แก้ตามจริง
import DashboardCard from "./DashboardCard";
import dayjs from "dayjs";
import Image from "next/image";
import { YoutubeOutlined } from "@ant-design/icons";
import { formatNumber } from "@/utils";

const { Text } = Typography;

interface ChannelOverviewData {
    logo: string;
    name: string;
    description: string;
    channelUrl?: string | undefined;
    publishedAt: string;
    subscribers?: number | string;
    videosCount?: number | string;
    views?: number | string;
}

export default function ChannelOverview() {
    const api = usePublicAxios();
    const [data, setData] = useState<ChannelOverviewData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let mounted = true;
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await api.get("/youtube/channel/overview");
                if (!mounted) return;
                setData({
                    logo: res.data.snippet?.thumbnails?.high?.url || "",
                    name: res.data.snippet?.localized?.title || "Unknown Channel",
                    description: res.data.snippet?.localized?.description || "",
                    channelUrl: res.data.snippet?.customUrl
                        ? `https://www.youtube.com/${res.data.snippet.customUrl}`
                        : res.data.id
                            ? `https://www.youtube.com/channel/${res.data.id}`
                            : undefined,
                    publishedAt: res.data.snippet?.publishedAt
                        ? dayjs(res.data.snippet.publishedAt).format("MM/DD/YYYY")
                        : "",
                    subscribers: formatNumber(res.data.statistics?.subscriberCount) || '-',
                    videosCount: formatNumber(res.data.statistics?.videoCount) || '-',
                    views: formatNumber(res.data.statistics?.viewCount) || '-',
                });
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
            } catch (err: any) {
                if (!mounted) return;
                setError(err?.message || "เกิดข้อผิดพลาดในการดึงข้อมูล");
            } finally {
                if (mounted) setLoading(false);
            }
        };

        fetchData();

        return () => {
            mounted = false;
        };
    }, [api]);

    return (
        <DashboardCard title="Channel Overview" bordered>
            {loading ? (
                <div style={{ display: "flex", justifyContent: "center", padding: 20 }}>
                    <Spin />
                </div>
            ) : error ? (
                <Alert type="error" message="Error" description={error} />
            ) : data ? (
                <Row>
                    <Col span={24} style={{ textAlign: "center", marginBottom: 16 }}>
                        {data.logo ? (
                            // next/image ต้องการ src ไม่ว่าง — เราตรวจก่อนแล้ว
                            <div style={{ display: "inline-block", borderRadius: "50%", overflow: "hidden", width: 80, height: 80 }}>
                                <Image
                                    src={data.logo}
                                    alt={data.name || "Channel Logo"}
                                    width={80}
                                    height={80}
                                    style={{ objectFit: "cover", display: "block" }}
                                    priority={true}
                                />
                            </div>
                        ) : (
                            <Avatar size={80} style={{ background: "#ddd" }} icon={undefined}>
                                {data.name ? String(data.name).slice(0, 1).toUpperCase() : "?"}
                            </Avatar>
                        )}
                        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 8 }}>
                            {data.channelUrl ? (
                                <a
                                    href={data.channelUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Open YouTube channel"
                                    style={{ color: "inherit", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}
                                >
                                    <span style={{ fontSize: 18, fontWeight: 600 }}>{data.name}</span>
                                    <YoutubeOutlined style={{ color: "#FF0000", fontSize: 18 }} />
                                </a>
                            ) : (
                                <span style={{ fontSize: 18, fontWeight: 600 }}>{data.name}</span>
                            )}
                        </div>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                            Joined {data.publishedAt}
                        </Text>
                    </Col>
                    <Col span={8}>
                        <Text type="secondary">Subscribers</Text>
                        <div style={{ fontSize: 20, fontWeight: 600 }}>{data.subscribers ?? "-"}</div>
                    </Col>
                    <Col span={8}>
                        <Text type="secondary">Videos</Text>
                        <div style={{ fontSize: 20, fontWeight: 600 }}>{data.videosCount ?? "-"}</div>
                    </Col>
                    <Col span={8}>
                        <Text type="secondary">Views</Text>
                        <div style={{ fontSize: 20, fontWeight: 600 }}>{data.views ?? "-"}</div>
                    </Col>
                </Row>
            ) : (
                <Text type="secondary">ไม่มีข้อมูล</Text>
            )}
        </DashboardCard>
    );
}