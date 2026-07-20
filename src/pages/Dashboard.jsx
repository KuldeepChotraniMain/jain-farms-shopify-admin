import { useEffect } from "react";
import { Row, Col, Card, Select, Table, Tag, Avatar, Button, Skeleton, Empty } from "antd";
import { FilterOutlined, MoreOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboardData } from "../redux/slices/dashboardSlice";
import StatCard from "../components/StatCard";
import OverviewChart from "../components/OverviewChart";
import AccuracyGauge from "../components/AccuracyGauge";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { cards, overview, purchaseHistory, contacts, status } = useSelector(
    (state) => state.dashboard
  );

  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  const loading = status === "loading" || status === "idle";

  const columns = [
    {
      title: "User name",
      dataIndex: "name",
      key: "name",
      render: (_, record) => (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar src={record.avatar} size={36} />
          <div>
            <div style={{ fontWeight: 600 }}>{record.name}</div>
            <div style={{ fontSize: 12, color: "#98A2B3" }}>{record.email}</div>
          </div>
        </div>
      ),
    },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Activity Type", dataIndex: "activityType", key: "activityType" },
    {
      title: "Summary",
      dataIndex: "summary",
      key: "summary",
      render: (text) => <a>{text}</a>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (statusVal) => (
        <Tag
          color={statusVal === "Completed" ? "success" : "processing"}
          style={{ borderRadius: 999, padding: "2px 12px", border: "none" }}
        >
          {statusVal}
        </Tag>
      ),
    },
    {
      title: "",
      key: "actions",
      width: 40,
      render: () => <MoreOutlined />,
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Row gutter={[20, 20]}>
        {(loading ? Array.from({ length: 4 }) : cards).map((card, i) => (
          <Col xs={24} sm={12} lg={6} key={card?.key || i}>
            {loading ? (
              <Card><Skeleton active paragraph={{ rows: 2 }} /></Card>
            ) : (
              <StatCard {...card} />
            )}
          </Col>
        ))}
      </Row>

      <Row gutter={[20, 20]}>
        <Col xs={24} lg={16}>
          <Card
            bordered={false}
            title={<span style={{ fontSize: 18, fontWeight: 700 }}>Overview</span>}
            extra={
              <Select
                defaultValue="Last Month"
                style={{ width: 140 }}
                options={[
                  { value: "Last Month", label: "Last Month" },
                  { value: "This Month", label: "This Month" },
                  { value: "This Year", label: "This Year" },
                ]}
              />
            }
          >
            {loading ? (
              <Skeleton active paragraph={{ rows: 6 }} />
            ) : (
              <>
                <div style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>
                  {overview?.total}
                </div>
                <OverviewChart data={overview?.points || []} />
              </>
            )}
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            bordered={false}
            title={<span style={{ fontSize: 18, fontWeight: 700 }}>Recent Purchase History</span>}
            extra={<MoreOutlined />}
            style={{ height: "100%" }}
          >
            {loading ? (
              <Skeleton active paragraph={{ rows: 6 }} />
            ) : (
              <>
                <Row gutter={12} style={{ marginBottom: 12 }}>
                  {purchaseHistory?.breakdown.map((item) => (
                    <Col span={8} key={item.key}>
                      <div
                        style={{
                          background: "#F7F8FA",
                          borderRadius: 12,
                          padding: "10px 12px",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#667085" }}>
                          <span
                            style={{
                              width: 7,
                              height: 7,
                              borderRadius: "50%",
                              background: item.color,
                              display: "inline-block",
                            }}
                          />
                          {item.label}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 16, marginTop: 4 }}>
                          {item.value}
                        </div>
                      </div>
                    </Col>
                  ))}
                </Row>
                <AccuracyGauge value={purchaseHistory?.completedAccuracy} />
              </>
            )}
          </Card>
        </Col>
      </Row>

      <Card
        bordered={false}
        title={<span style={{ fontSize: 18, fontWeight: 700 }}>Customer Contacts</span>}
        extra={<Button icon={<FilterOutlined />}>Filters</Button>}
      >
        <Table
          rowKey="id"
          columns={columns}
          dataSource={contacts}
          loading={loading}
          pagination={{ pageSize: 5 }}
          locale={{ emptyText: <Empty description="No contacts yet" /> }}
        />
      </Card>
    </div>
  );
}
