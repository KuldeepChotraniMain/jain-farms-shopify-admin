import { useEffect, useState } from "react";
import { Card, Tag, Typography, Form, Select, Switch, Input, Button, Row, Col, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CrudTable from "../components/CrudTable";
import {
  fetchTaxRates, createTaxRate, updateTaxRate, deleteTaxRate,
  fetchTaxSettings, updateTaxSettings,
} from "../redux/slices/taxSlice";

const { Title } = Typography;

export default function TaxManagement() {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);
  const { rates, settings } = useSelector((state) => state.tax);

  useEffect(() => {
    dispatch(fetchTaxRates());
    dispatch(fetchTaxSettings());
  }, [dispatch]);

  useEffect(() => {
    if (settings.data) form.setFieldsValue(settings.data);
  }, [settings.data]); // eslint-disable-line react-hooks/exhaustive-deps

  const columns = [
    { title: "Tax Rule", dataIndex: "name", key: "name" },
    { title: "Rate", dataIndex: "rate", key: "rate", render: (v) => `${v}%` },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (v) => <Tag color={v === "Inclusive" ? "success" : "processing"}>{v}</Tag>,
    },
    { title: "Applies To", dataIndex: "appliesTo", key: "appliesTo" },
  ];

  const fields = [
    { name: "name", label: "Rule name", required: true },
    { name: "rate", label: "Rate (%)", type: "number", required: true, min: 0, max: 100 },
    { name: "type", label: "Type", type: "select", options: [
      { label: "Inclusive", value: "Inclusive" }, { label: "Exclusive", value: "Exclusive" },
    ], required: true },
    { name: "appliesTo", label: "Applies to category", required: true },
  ];

  const handleSaveSettings = async () => {
    try {
      const values = await form.validateFields();
      setSaving(true);
      await dispatch(updateTaxSettings(values));
      message.success("Tax settings updated.");
    } catch (err) {
      if (!err?.errorFields) message.error(err?.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card bordered={false}>
        <Title level={4} style={{ marginTop: 0 }}>Tax Settings</Title>
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col xs={24} md={8}>
              <Form.Item name="defaultMode" label="Default pricing mode" rules={[{ required: true }]}>
                <Select options={[
                  { label: "Inclusive of tax", value: "Inclusive" },
                  { label: "Exclusive of tax", value: "Exclusive" },
                ]} />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item name="taxRegistrationNumber" label="Tax registration number (GSTIN)" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item name="displayTaxOnInvoice" label="Show tax breakup on invoice" valuePropName="checked">
                <Switch />
              </Form.Item>
            </Col>
          </Row>
          <Button type="primary" loading={saving} onClick={handleSaveSettings}>
            Save settings
          </Button>
        </Form>
      </Card>

      <CrudTable
        title="Tax Rates"
        description="Per-category tax rules used when calculating product prices and invoices."
        data={rates.data}
        loading={rates.status === "loading"}
        columns={columns}
        fields={fields}
        addButtonLabel="Add tax rule"
        onCreate={(values) => dispatch(createTaxRate(values))}
        onUpdate={(id, values) => dispatch(updateTaxRate({ id, payload: values }))}
        onDelete={(id) => dispatch(deleteTaxRate(id))}
      />
    </div>
  );
}
