import { useEffect, useState } from "react";
import {
  Card,
  Table,
  Button,
  Drawer,
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  DatePicker,
  Popconfirm,
  Typography,
  Space,
  message,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";

const { Title } = Typography;

/**
 * Generic list + add/edit drawer used across the catalog, marketing,
 * ops, and finance modules so each page only has to describe its
 * columns and form fields, not rebuild the CRUD chrome every time.
 *
 * fields: [{ name, label, type: 'text'|'number'|'select'|'switch'|'date'|'textarea',
 *            options, rules, span }]
 */
export default function CrudTable({
  title,
  description,
  data = [],
  loading = false,
  columns,
  fields = [],
  rowKey = "id",
  onCreate,
  onUpdate,
  onDelete,
  extraToolbar,
  addButtonLabel = "Add new",
  pagination,
}) {
  const [form] = Form.useForm();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (drawerOpen) {
      form.setFieldsValue(editingRecord || {});
    }
  }, [drawerOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const openCreate = () => {
    setEditingRecord(null);
    form.resetFields();
    setDrawerOpen(true);
  };

  const openEdit = (record) => {
    setEditingRecord(record);
    setDrawerOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      if (editingRecord) {
        await onUpdate?.(editingRecord[rowKey], values);
        message.success("Changes saved.");
      } else {
        await onCreate?.(values);
        message.success("Created successfully.");
      }
      setDrawerOpen(false);
    } catch (err) {
      if (err?.errorFields) return; // validation error, already shown inline
      message.error(err?.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (record) => {
    try {
      await onDelete?.(record[rowKey]);
      message.success("Deleted.");
    } catch (err) {
      message.error(err?.message || "Could not delete.");
    }
  };

  const actionColumn = {
    title: "",
    key: "__actions",
    width: 90,
    render: (_, record) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(record)} />
        <Popconfirm
          title="Delete this item?"
          description="This can't be undone."
          onConfirm={() => handleDelete(record)}
          okButtonProps={{ danger: true }}
        >
          <Button size="small" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      </Space>
    ),
  };

  const finalColumns = onDelete || onUpdate ? [...columns, actionColumn] : columns;

  const renderField = (field) => {
    const commonRules = field.rules ?? (field.required ? [{ required: true, message: `${field.label} is required.` }] : []);

    let control;
    switch (field.type) {
      case "number":
        control = <InputNumber style={{ width: "100%" }} min={field.min} max={field.max} addonAfter={field.suffix} />;
        break;
      case "select":
        control = <Select options={field.options} mode={field.multiple ? "multiple" : undefined} placeholder={field.placeholder} allowClear />;
        break;
      case "switch":
        control = <Switch />;
        break;
      case "date":
        control = <DatePicker style={{ width: "100%" }} />;
        break;
      case "textarea":
        control = <Input.TextArea rows={3} />;
        break;
      default:
        control = <Input placeholder={field.placeholder} />;
    }

    return (
      <Form.Item
        key={field.name}
        name={field.name}
        label={field.label}
        rules={commonRules}
        valuePropName={field.type === "switch" ? "checked" : "value"}
        initialValue={field.initialValue}
      >
        {control}
      </Form.Item>
    );
  };

  return (
    <Card bordered={false}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, gap: 12, flexWrap: "wrap" }}>
        <div>
          <Title level={4} style={{ margin: 0 }}>{title}</Title>
          {description && <div style={{ color: "#98A2B3", fontSize: 13, marginTop: 4 }}>{description}</div>}
        </div>
        <Space>
          {extraToolbar}
          {onCreate && (
            <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
              {addButtonLabel}
            </Button>
          )}
        </Space>
      </div>

      <Table
        rowKey={rowKey}
        columns={finalColumns}
        dataSource={data}
        loading={loading}
        pagination={pagination ?? { pageSize: 8 }}
        scroll={{ x: "max-content" }}
      />

      <Drawer
        title={editingRecord ? `Edit ${title}` : `New ${title}`}
        width={420}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        extra={
          <Space>
            <Button onClick={() => setDrawerOpen(false)}>Cancel</Button>
            <Button type="primary" loading={submitting} onClick={handleSubmit}>
              Save
            </Button>
          </Space>
        }
      >
        <Form form={form} layout="vertical">
          {fields.map(renderField)}
        </Form>
      </Drawer>
    </Card>
  );
}
