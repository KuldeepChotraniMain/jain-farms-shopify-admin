import { useEffect } from "react";
import { Tag } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CrudTable from "../components/CrudTable";
import { fetchNotifications, createNotification, updateNotification, deleteNotification } from "../redux/slices/notificationsSlice";

export default function Notifications() {
  const dispatch = useDispatch();
  const { data, status } = useSelector((state) => state.notifications);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const columns = [
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Audience", dataIndex: "audience", key: "audience" },
    { title: "Channel", dataIndex: "channel", key: "channel" },
    {
      title: "Mode",
      dataIndex: "mode",
      key: "mode",
      render: (v) => <Tag color={v === "Instant" ? "processing" : "default"}>{v}</Tag>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={v === "Sent" ? "success" : v === "Scheduled" ? "warning" : "default"}>{v}</Tag>,
    },
    { title: "Sent / Scheduled At", dataIndex: "sentAt", key: "sentAt" },
  ];

  const fields = [
    { name: "title", label: "Notification title", required: true },
    { name: "audience", label: "Audience", type: "select", options: [
      { label: "All Customers", value: "All Customers" },
      { label: "New Customers", value: "New Customers" },
      { label: "Inactive 30 days", value: "Inactive 30 days" },
      { label: "Wishlist users", value: "Wishlist users" },
    ], required: true },
    { name: "channel", label: "Channel(s)", type: "select", options: [
      { label: "Push", value: "Push" },
      { label: "Email", value: "Email" },
      { label: "WhatsApp", value: "WhatsApp" },
      { label: "Push + Email", value: "Push + Email" },
      { label: "Email + SMS", value: "Email + SMS" },
    ], required: true },
    { name: "mode", label: "Send mode", type: "select", options: [
      { label: "Instant", value: "Instant" }, { label: "Scheduled", value: "Scheduled" },
    ], required: true, initialValue: "Instant" },
    { name: "sentAt", label: "Send / schedule time", placeholder: "YYYY-MM-DD HH:mm", required: true },
    { name: "status", label: "Status", type: "select", options: [
      { label: "Scheduled", value: "Scheduled" }, { label: "Sent", value: "Sent" },
    ], required: true, initialValue: "Scheduled" },
  ];

  return (
    <CrudTable
      title="Notifications"
      description="Send instant push/WhatsApp/email blasts, or schedule campaigns ahead of time."
      data={data}
      loading={status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="New notification"
      onCreate={(values) => dispatch(createNotification(values))}
      onUpdate={(id, values) => dispatch(updateNotification({ id, payload: values }))}
      onDelete={(id) => dispatch(deleteNotification(id))}
    />
  );
}
