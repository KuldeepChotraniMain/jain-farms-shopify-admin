import { useEffect } from "react";
import { Card, Table, Tag, Typography, Progress } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { fetchInventory } from "../redux/slices/inventorySlice";

const { Title } = Typography;

export default function Inventory() {
  const dispatch = useDispatch();
  const { data, total, page, pageSize, status } = useSelector((state) => state.inventory);

  useEffect(() => {
    dispatch(fetchInventory({ page: 1, pageSize: 10 }));
  }, [dispatch]);

  const columns = [
    { title: "Product", dataIndex: "name", key: "name" },
    { title: "SKU", dataIndex: "sku", key: "sku" },
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
      render: (v) => (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Progress
            percent={Math.min(100, (v / 200) * 100)}
            showInfo={false}
            size="small"
            style={{ width: 80 }}
            strokeColor="#14C79A"
          />
          <span>{v}</span>
        </div>
      ),
    },
    { title: "Price", dataIndex: "price", key: "price", render: (v) => `$${v}` },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={v === "Active" ? "success" : "default"}>{v}</Tag>,
    },
  ];

  return (
    <Card bordered={false}>
      <Title level={4} style={{ marginBottom: 20 }}>Inventory</Title>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={status === "loading"}
        pagination={{
          current: page,
          pageSize,
          total,
          onChange: (p, ps) => dispatch(fetchInventory({ page: p, pageSize: ps })),
        }}
      />
    </Card>
  );
}
