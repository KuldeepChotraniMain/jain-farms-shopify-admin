import { useEffect } from "react";
import { Tag } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CrudTable from "../components/CrudTable";
import { fetchTemplates, createTemplate, updateTemplate, deleteTemplate } from "../redux/slices/templatesSlice";

const CHANNEL_COLOR = { Email: "blue", SMS: "purple", WhatsApp: "green" };

export default function Templates() {
  const dispatch = useDispatch();
  const { data, status } = useSelector((state) => state.templates);

  useEffect(() => {
    dispatch(fetchTemplates());
  }, [dispatch]);

  const columns = [
    { title: "Transaction Event", dataIndex: "event", key: "event" },
    {
      title: "Channel",
      dataIndex: "channel",
      key: "channel",
      render: (v) => <Tag color={CHANNEL_COLOR[v]}>{v}</Tag>,
    },
    { title: "Subject / Preview", dataIndex: "subject", key: "subject" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={v === "Active" ? "success" : "default"}>{v}</Tag>,
    },
  ];

  const fields = [
    { name: "event", label: "Transaction event", type: "select", options: [
      "Order Placed", "Order Confirmed", "Order Shipped", "Order Out for Delivery",
      "Order Delivered", "Order Cancelled", "Payment Failed", "Refund Processed",
    ].map((e) => ({ label: e, value: e })), required: true },
    { name: "channel", label: "Channel", type: "select", options: [
      { label: "Email", value: "Email" }, { label: "SMS", value: "SMS" }, { label: "WhatsApp", value: "WhatsApp" },
    ], required: true },
    { name: "subject", label: "Subject / preview text", required: true },
    { name: "status", label: "Status", type: "select", options: [
      { label: "Active", value: "Active" }, { label: "Inactive", value: "Inactive" },
    ], required: true, initialValue: "Active" },
  ];

  return (
    <CrudTable
      title="Email / SMS / WhatsApp Templates"
      description="One template per transaction event and channel — order placed, shipped, delivered, cancelled, and more."
      data={data}
      loading={status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="New template"
      onCreate={(values) => dispatch(createTemplate(values))}
      onUpdate={(id, values) => dispatch(updateTemplate({ id, payload: values }))}
      onDelete={(id) => dispatch(deleteTemplate(id))}
    />
  );
}
