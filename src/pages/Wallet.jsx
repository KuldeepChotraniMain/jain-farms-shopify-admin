import { useEffect, useState } from "react";
import { Card, Table, Tag, Typography, Button, Modal, Form, Select, InputNumber, Input, message } from "antd";
import { WalletOutlined, PlusOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchWalletTransactions, adjustWallet } from "../redux/slices/customersSlice";
import { fetchCustomers } from "../redux/slices/customersSlice";

const { Title } = Typography;

const TYPE_COLOR = { Credit: "success", Cashback: "success", Debit: "error", Refund: "processing" };

export default function Wallet() {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { wallet, walletStatus, walletPage, walletPageSize, walletTotal, data: customers } = useSelector((state) => state.customers);

  useEffect(() => {
    dispatch(fetchWalletTransactions({ page: 1, pageSize: 10 }));
    dispatch(fetchCustomers({ page: 1, pageSize: 50 }));
  }, [dispatch]);

  const columns = [
    { title: "Customer", dataIndex: "customer", key: "customer" },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (v) => <Tag color={TYPE_COLOR[v]}>{v}</Tag>,
    },
    { title: "Amount", dataIndex: "amount", key: "amount", render: (v, r) => `${r.type === "Debit" ? "-" : "+"}₹${v}` },
    { title: "Reason", dataIndex: "reason", key: "reason" },
    { title: "Date", dataIndex: "date", key: "date" },
  ];

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      await dispatch(adjustWallet(values));
      message.success("Wallet updated.");
      setModalOpen(false);
      form.resetFields();
    } catch (err) {
      if (!err?.errorFields) message.error(err?.message || "Could not update wallet.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card bordered={false}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <Title level={4} style={{ margin: 0 }}><WalletOutlined /> Wallet Management</Title>
          <div style={{ color: "#98A2B3", fontSize: 13, marginTop: 4 }}>
            Credit, debit, and audit customer wallet balances — cashback, refunds, and manual adjustments.
          </div>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
          Adjust wallet
        </Button>
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={wallet}
        loading={walletStatus === "loading"}
        pagination={{
          current: walletPage,
          pageSize: walletPageSize,
          total: walletTotal,
          onChange: (page, pageSize) => dispatch(fetchWalletTransactions({ page, pageSize })),
        }}
      />

      <Modal
        title="Adjust customer wallet"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleSubmit}
        confirmLoading={submitting}
        okText="Apply"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="customerId" label="Customer" rules={[{ required: true }]}>
            <Select
              showSearch
              placeholder="Select customer"
              optionFilterProp="label"
              options={customers.map((c) => ({ label: `${c.name} (₹${c.walletBalance})`, value: c.id }))}
            />
          </Form.Item>
          <Form.Item name="type" label="Type" rules={[{ required: true }]} initialValue="Credit">
            <Select options={[
              { label: "Credit (add funds)", value: "Credit" },
              { label: "Debit (remove funds)", value: "Debit" },
              { label: "Cashback", value: "Cashback" },
              { label: "Refund", value: "Refund" },
            ]} />
          </Form.Item>
          <Form.Item name="amount" label="Amount (₹)" rules={[{ required: true }]}>
            <InputNumber style={{ width: "100%" }} min={1} />
          </Form.Item>
          <Form.Item name="reason" label="Reason" rules={[{ required: true }]}>
            <Input placeholder="e.g. Referral bonus, order cancellation…" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
