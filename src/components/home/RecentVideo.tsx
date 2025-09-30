import usePublicAxios from "@/hooks/usePublicAxiosInstance";
import DashboardCard from "./DashboardCard";
import { useEffect, useRef, useState } from "react";
import { formatNumber } from "@/utils";
import dayjs from "dayjs";
import { Alert, Button, Card, Carousel, Col, Row, Space, Spin, Typography } from "antd";
import Image from "next/image";
import { CommentOutlined, EyeOutlined, LeftOutlined, LikeOutlined, RightOutlined } from "@ant-design/icons";

interface RecentVideoListItem {
    id: string;
    title: string;
    thumbnailUrl: string;
    videoUrl: string;
    viewCount: number | string;
    likeCount: number | string;
    commentCount: number | string;
    publishedAt: string;
}

const { Text, Paragraph } = Typography;

export default function RecentVideo() {
    const api = usePublicAxios();
    const [recentListData, setRecentListData] = useState<RecentVideoListItem[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const carouselRef = useRef<any>(null);


    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await api.get("/youtube/recent-videos");
                console.log("Recent Videos API Response:", response.data);
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const videos = response.data.items.map((item: any) => ({
                    id: item.id,
                    title: item.title || "Untitled Video",
                    thumbnailUrl: item.thumbnails?.high?.url || "",
                    videoUrl: item.url,
                    viewCount: formatNumber(item.statistics?.viewCount) || '0',
                    likeCount: formatNumber(item.statistics?.likeCount) || '0',
                    commentCount: formatNumber(item.statistics?.commentCount) || '0',
                    publishedAt: item.publishedAt
                        ? dayjs(item.publishedAt).format("MMM D, YYYY")
                        : "",
                }));
                console.log("Parsed Videos:", videos);
                setRecentListData(videos);
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
            } catch (error: any) {
                console.error("API Error:", error);
                setError(error?.message || "Failed to load recent videos");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [api]);

    const handlePrev = () => {
        carouselRef.current?.prev();
    };

    const handleNext = () => {
        carouselRef.current?.next();
    };

    const renderVideoCard = (video: RecentVideoListItem) => (
        <div style={{ paddingBottom: 16, paddingLeft: 8, paddingRight: 8 }}>
            <Card
                hoverable
                style={{ height: '100%' }}
                cover={
                    <div style={{
                        position: 'relative',
                        paddingTop: '56.25%', // 16:9 aspect ratio
                        overflow: 'hidden'
                    }}>
                        {video.thumbnailUrl ? (
                            <a
                                href={video.videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    display: 'block'
                                }}
                            >
                                <Image
                                    src={video.thumbnailUrl}
                                    alt={video.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    unoptimized
                                />
                            </a>
                        ) : (
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                background: '#f0f0f0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                No Thumbnail
                            </div>
                        )}
                    </div>
                }
            >
                <Paragraph
                    ellipsis={{ rows: 2 }}
                    style={{ fontWeight: 600, fontSize: 14, marginBottom: 8, minHeight: 42 }}
                    title={video.title}
                >
                    <a
                        href={video.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'inherit' }}
                    >
                        {video.title}
                    </a>
                </Paragraph>

                <Row gutter={[8, 8]}>
                    <Col span={8}>
                        <Space size={4}>
                            <EyeOutlined style={{ fontSize: 12 }} />
                            <Text style={{ fontSize: 12 }}>{video.viewCount}</Text>
                        </Space>
                    </Col>
                    <Col span={8}>
                        <Space size={4}>
                            <LikeOutlined style={{ fontSize: 12 }} />
                            <Text style={{ fontSize: 12 }}>{video.likeCount}</Text>
                        </Space>
                    </Col>
                    <Col span={8}>
                        <Space size={4}>
                            <CommentOutlined style={{ fontSize: 12 }} />
                            <Text style={{ fontSize: 12 }}>{video.commentCount}</Text>
                        </Space>
                    </Col>
                </Row>
                <div style={{ marginTop: 8, fontSize: 11, color: '#8c8c8c' }}>
                    {video.publishedAt}
                </div>
            </Card>
        </div>
    );

    return (
        <DashboardCard
            title="Recent Videos"
            bordered
            extra={
                <Space>
                    <Button
                        type="text"
                        icon={<LeftOutlined />}
                        onClick={handlePrev}
                        size="small"
                    />
                    <Button
                        type="text"
                        icon={<RightOutlined />}
                        onClick={handleNext}
                        size="small"
                    />
                </Space>
            }
        >
            {loading ? (
                <div style={{ display: "flex", justifyContent: "center", padding: 20 }}>
                    <Spin />
                </div>
            ) : error ? (
                <Alert type="error" message={error} />
            ) : recentListData && recentListData.length > 0 ? (
                <Carousel
                    ref={carouselRef}
                    slidesToShow={1}
                    slidesToScroll={1}
                    dots={false}
                    arrows={false}
                    autoplay={{
                        dotDuration: true,
                    }}
                    autoplaySpeed={3000}
                    responsive={[
                        {
                            breakpoint: 1024,
                            settings: {
                                slidesToShow: 2,
                            },
                        },
                        {
                            breakpoint: 768,
                            settings: {
                                slidesToShow: 1,
                            },
                        },
                    ]}
                >
                    {recentListData.map((video) => (
                        <div key={video.id}>
                            {renderVideoCard(video)}
                        </div>
                    ))}
                </Carousel>
            ) : (
                <div style={{ padding: 20, textAlign: 'center' }}>
                    <Text type="secondary">No videos available</Text>
                </div>
            )}
        </DashboardCard>
    );
}