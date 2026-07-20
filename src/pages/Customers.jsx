import { useEffect } from "react";
import { Tag, Avatar } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CrudTable from "../components/CrudTable";
import { fetchCustomers, createCustomer, updateCustomer, deleteCustomer } from "../redux/slices/customersSlice";

export default function Customers() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const customers = useSelector((state) => state.customers);

  useEffect(() => {
    dispatch(fetchCustomers({ page: 1, pageSize: 10 }));
  }, [dispatch]);

  const columns = [
    {
      title: "Customer",
      dataIndex: "name",
      key: "name",
      render: (_, record) => (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar src={record.avatar} size={32} />
          <div>
            <div style={{ fontWeight: 600 }}>{record.name}</div>
            <div style={{ fontSize: 12, color: "#98A2B3" }}>{record.email}</div>
          </div>
        </div>
      ),
    },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Orders", dataIndex: "orders", key: "orders", align: "center" },
    { title: "Total Spend", dataIndex: "totalSpend", key: "totalSpend", render: (v) => `₹${v}` },
    {
      title: "Wallet",
      dataIndex: "walletBalance",
      key: "walletBalance",
      render: (v, record) => (
        <a onClick={() => navigate("/wallet", { state: { customerId: record.id } })}>₹{v}</a>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={v === "Active" ? "success" : "error"}>{v}</Tag>,
    },
  ];

  const fields = [
    { name: "name", label: "Full name", required: true },
    { name: "email", label: "Email", required: true },
    { name: "phone", label: "Phone", required: true },
    { name: "status", label: "Status", type: "select", options: [
      { label: "Active", value: "Active" }, { label: "Blocked", value: "Blocked" },
    ], required: true, initialValue: "Active" },
  ];

  return (
    <CrudTable
      title="Customer Management"
      description="A unified customer list synced across the iOS, Android, and web apps."
      data={customers.data}
      loading={customers.status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="Add customer"
      pagination={{
        current: customers.page,
        pageSize: customers.pageSize,
        total: customers.total,
        onChange: (page, pageSize) => dispatch(fetchCustomers({ page, pageSize })),
      }}
      onCreate={(values) => dispatch(createCustomer({ ...values, orders: 0, totalSpend: 0, walletBalance: 0, joinedOn: new Date().toISOString().slice(0, 10) }))}
      onUpdate={(id, values) => dispatch(updateCustomer({ id, payload: values }))}
      onDelete={(id) => dispatch(deleteCustomer(id))}
    />
  );
}
