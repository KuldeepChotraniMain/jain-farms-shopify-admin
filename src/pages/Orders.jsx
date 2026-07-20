import { useEffect } from "react";
import { Card, Table, Tag, Typography } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../redux/slices/ordersSlice";

const { Title } = Typography;

const PAYMENT_COLOR = { Paid: "success", Pending: "warning", Refunded: "default" };
const FULFILL_COLOR = {
  Fulfilled: "success",
  Unfulfilled: "error",
  "Partially Fulfilled": "processing",
  Cancelled: "default",
};

export default function Orders() {
  const dispatch = useDispatch();
  const { data, total, page, pageSize, status } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrders({ page: 1, pageSize: 10 }));
  }, [dispatch]);

  const columns = [
    { title: "Order", dataIndex: "id", key: "id", render: (v) => <a>{v}</a> },
    { title: "Date", dataIndex: "date", key: "date" },
    { title: "Customer", dataIndex: "customer", key: "customer" },
    { title: "Pin Code", dataIndex: "pincode", key: "pincode" },
    { title: "Delivery Date", dataIndex: "deliveryDate", key: "deliveryDate" },
    { title: "Slot", dataIndex: "deliverySlot", key: "deliverySlot" },
    { title: "Items", dataIndex: "items", key: "items", align: "center" },
    { title: "Total", dataIndex: "total", key: "total", render: (v) => `₹${v}` },
    {
      title: "Payment",
      dataIndex: "paymentStatus",
      key: "paymentStatus",
      render: (v) => <Tag color={PAYMENT_COLOR[v]}>{v}</Tag>,
    },
    {
      title: "Fulfillment",
      dataIndex: "fulfillmentStatus",
      key: "fulfillmentStatus",
      render: (v) => <Tag color={FULFILL_COLOR[v]}>{v}</Tag>,
    },
  ];

  return (
    <Card bordered={false}>
      <Title level={4} style={{ marginBottom: 20 }}>Sales Orders</Title>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={status === "loading"}
        pagination={{
          current: page,
          pageSize,
          total,
          onChange: (p, ps) => dispatch(fetchOrders({ page: p, pageSize: ps })),
        }}
      />
    </Card>
  );
}
