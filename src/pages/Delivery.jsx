import { useEffect, useState } from "react";
import { Card, Tabs, Tag, Rate, Typography, Form, Switch, InputNumber, Button, Row, Col, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CrudTable from "../components/CrudTable";
import {
  fetchPartners, createPartner, updatePartner, deletePartner,
  fetchSlots, createSlot, updateSlot, deleteSlot,
  fetchDeliverySettings, updateDeliverySettings,
} from "../redux/slices/deliverySlice";

const { Title } = Typography;

function PartnersTab() {
  const dispatch = useDispatch();
  const { partners } = useSelector((state) => state.delivery);

  useEffect(() => {
    dispatch(fetchPartners());
  }, [dispatch]);

  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Zone", dataIndex: "zone", key: "zone" },
    { title: "Active Orders", dataIndex: "activeOrders", key: "activeOrders", align: "center" },
    { title: "Rating", dataIndex: "rating", key: "rating", render: (v) => <Rate disabled allowHalf defaultValue={Number(v)} style={{ fontSize: 13 }} /> },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={v === "Online" ? "success" : "default"}>{v}</Tag>,
    },
  ];

  const fields = [
    { name: "name", label: "Full name", required: true },
    { name: "phone", label: "Phone", required: true },
    { name: "zone", label: "Zone", type: "select", options: [
      { label: "Zone A", value: "Zone A" }, { label: "Zone B", value: "Zone B" }, { label: "Zone C", value: "Zone C" },
    ], required: true },
    { name: "status", label: "Status", type: "select", options: [
      { label: "Online", value: "Online" }, { label: "Offline", value: "Offline" },
    ], required: true, initialValue: "Offline" },
  ];

  return (
    <CrudTable
      title="Delivery Partners"
      data={partners.data}
      loading={partners.status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="Add partner"
      onCreate={(values) => dispatch(createPartner({ ...values, activeOrders: 0, rating: "4.5" }))}
      onUpdate={(id, values) => dispatch(updatePartner({ id, payload: values }))}
      onDelete={(id) => dispatch(deletePartner(id))}
    />
  );
}

function SlotsTab() {
  const dispatch = useDispatch();
  const { slots } = useSelector((state) => state.delivery);

  useEffect(() => {
    dispatch(fetchSlots());
  }, [dispatch]);

  const columns = [
    { title: "Time Slot", dataIndex: "label", key: "label" },
    { title: "Capacity / day", dataIndex: "capacity", key: "capacity" },
    {
      title: "Active",
      dataIndex: "active",
      key: "active",
      render: (v) => <Tag color={v ? "success" : "default"}>{v ? "Active" : "Paused"}</Tag>,
    },
  ];

  const fields = [
    { name: "label", label: "Slot label", placeholder: "e.g. 8:00 AM - 10:00 AM", required: true },
    { name: "capacity", label: "Order capacity per day", type: "number", required: true },
    { name: "active", label: "Active", type: "switch", initialValue: true },
  ];

  return (
    <CrudTable
      title="Delivery Slots"
      description="Time windows customers can pick at checkout."
      data={slots.data}
      loading={slots.status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="Add slot"
      onCreate={(values) => dispatch(createSlot(values))}
      onUpdate={(id, values) => dispatch(updateSlot({ id, payload: values }))}
      onDelete={(id) => dispatch(deleteSlot(id))}
    />
  );
}

function SettingsTab() {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);
  const { settings } = useSelector((state) => state.delivery);

  useEffect(() => {
    dispatch(fetchDeliverySettings());
  }, [dispatch]);

  useEffect(() => {
    if (settings.data) form.setFieldsValue(settings.data);
  }, [settings.data]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setSaving(true);
      await dispatch(updateDeliverySettings(values));
      message.success("Delivery settings updated.");
    } catch (err) {
      if (!err?.errorFields) message.error(err?.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card bordered={false}>
      <Title level={4} style={{ marginTop: 0 }}>Delivery Date Feature</Title>
      <div style={{ color: "#98A2B3", fontSize: 13, marginBottom: 20 }}>
        Control whether customers can pick a delivery date at checkout, and how far ahead.
      </div>
      <Form form={form} layout="vertical">
        <Row gutter={16}>
          <Col xs={24} md={6}>
            <Form.Item name="allowScheduledDelivery" label="Allow scheduled delivery" valuePropName="checked">
              <Switch />
            </Form.Item>
          </Col>
          <Col xs={24} md={6}>
            <Form.Item name="sameDayDelivery" label="Same-day delivery" valuePropName="checked">
              <Switch />
            </Form.Item>
          </Col>
          <Col xs={24} md={6}>
            <Form.Item name="nextDayDelivery" label="Next-day delivery" valuePropName="checked">
              <Switch />
            </Form.Item>
          </Col>
          <Col xs={24} md={6}>
            <Form.Item name="maxDaysInAdvance" label="Max days in advance">
              <InputNumber style={{ width: "100%" }} min={0} max={30} />
            </Form.Item>
          </Col>
        </Row>
        <Button type="primary" loading={saving} onClick={handleSave}>
          Save settings
        </Button>
      </Form>
    </Card>
  );
}

export default function Delivery() {
  return (
    <Tabs
      defaultActiveKey="partners"
      items={[
        { key: "partners", label: "Delivery Partners", children: <PartnersTab /> },
        { key: "slots", label: "Delivery Slots", children: <SlotsTab /> },
        { key: "settings", label: "Delivery Date Settings", children: <SettingsTab /> },
      ]}
    />
  );
}
