import { useEffect } from "react";
import { Card, Table, Typography, Button, DatePicker, Space, Tag } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrderReport } from "../redux/slices/reportsSlice";

const { Title } = Typography;
const { RangePicker } = DatePicker;

function toCsv(rows) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const escape = (val) => `"${String(val).replace(/"/g, '""')}"`;
  const lines = [headers.join(",")];
  rows.forEach((row) => lines.push(headers.map((h) => escape(row[h])).join(",")));
  return lines.join("\n");
}

function downloadCsv(rows, filename) {
  const csv = toCsv(rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function Reports() {
  const dispatch = useDispatch();
  const { orderRows, status } = useSelector((state) => state.reports);

  useEffect(() => {
    dispatch(fetchOrderReport());
  }, [dispatch]);

  const columns = [
    { title: "Order", dataIndex: "id", key: "id" },
    { title: "Date", dataIndex: "date", key: "date" },
    { title: "Customer", dataIndex: "customer", key: "customer" },
    { title: "Pin Code", dataIndex: "pincode", key: "pincode" },
    { title: "Delivery Date", dataIndex: "deliveryDate", key: "deliveryDate" },
    { title: "Total", dataIndex: "total", key: "total", render: (v) => `₹${v}` },
    {
      title: "Payment",
      dataIndex: "paymentStatus",
      key: "paymentStatus",
      render: (v) => <Tag color={v === "Paid" ? "success" : v === "Pending" ? "warning" : "default"}>{v}</Tag>,
    },
    { title: "Fulfillment", dataIndex: "fulfillmentStatus", key: "fulfillmentStatus" },
  ];

  return (
    <Card bordered={false}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <Title level={4} style={{ margin: 0 }}>Reports</Title>
          <div style={{ color: "#98A2B3", fontSize: 13, marginTop: 4 }}>
            Export order data for accounting, reconciliation, or offline analysis.
          </div>
        </div>
        <Space>
          <RangePicker />
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={() => downloadCsv(orderRows, `orders-${new Date().toISOString().slice(0, 10)}.csv`)}
          >
            Download CSV
          </Button>
        </Space>
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={orderRows}
        loading={status === "loading"}
        pagination={{ pageSize: 10 }}
      />
    </Card>
  );
}
