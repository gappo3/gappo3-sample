"use client";
import React, { useEffect } from "react";
import { Card, Row, Col } from "antd";
import usePublicAxios from "@/hooks/usePublicAxiosInstance";

export default function Home() {
  const api = usePublicAxios();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // const response = await api.get("/youtube/channel/overview");
        // console.log("API Response:", response.data);
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    fetchData();
  }, [api]);

  return (
    <div style={{ padding: 24 }}>
      <Row gutter={[16, 16]} align="top">
        <Col xs={24} sm={24} md={6}>
          <Card title="Artist Ranking" variant="borderless">
            Card content
          </Card>
        </Col>
        <Col xs={24} sm={24} md={9}>
          <Card title="Artist Ranking" variant="borderless">
            Card content
          </Card>
        </Col>
        <Col xs={24} sm={24} md={9}>
          <Card title="Video Ranking" variant="borderless">
            Card content
          </Card>
        </Col>
      </Row>
    </div>
  );
}