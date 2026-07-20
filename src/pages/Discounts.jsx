import { useEffect } from "react";
import { Tag } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CrudTable from "../components/CrudTable";
import { fetchDiscounts, createDiscount, updateDiscount, deleteDiscount } from "../redux/slices/discountsSlice";

const TYPE_COLOR = {
  "Order Wise": "blue",
  "Product Wise": "purple",
  "Pin Code Wise": "cyan",
  "Payment Mode Wise": "gold",
  Referral: "green",
};

export default function Discounts() {
  const dispatch = useDispatch();
  const { data, status } = useSelector((state) => state.discounts);

  useEffect(() => {
    dispatch(fetchDiscounts());
  }, [dispatch]);

  const columns = [
    { title: "Code", dataIndex: "code", key: "code", render: (v) => <b>{v}</b> },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (v) => <Tag color={TYPE_COLOR[v]}>{v}</Tag>,
    },
    { title: "Details", dataIndex: "value", key: "value" },
    { title: "Pin Codes", dataIndex: "pincodeRestricted", key: "pincodeRestricted" },
    { title: "Payment Mode", dataIndex: "paymentMode", key: "paymentMode" },
    { title: "Expires", dataIndex: "expiresOn", key: "expiresOn" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={v === "Active" ? "success" : "default"}>{v}</Tag>,
    },
  ];

  const fields = [
    { name: "code", label: "Coupon code", required: true },
    { name: "type", label: "Discount type", type: "select", required: true, options: [
      { label: "Order Wise", value: "Order Wise" },
      { label: "Product Wise", value: "Product Wise" },
      { label: "Pin Code Wise", value: "Pin Code Wise" },
      { label: "Payment Mode Wise", value: "Payment Mode Wise" },
      { label: "Referral", value: "Referral" },
    ] },
    { name: "value", label: "Discount details", placeholder: "e.g. ₹100 off on ₹499+", required: true },
    { name: "pincodeRestricted", label: "Restricted pin codes", placeholder: "All, or comma-separated list", initialValue: "All" },
    { name: "paymentMode", label: "Payment mode", type: "select", options: [
      { label: "All", value: "All" }, { label: "UPI", value: "UPI" }, { label: "Card", value: "Card" },
      { label: "COD", value: "COD" }, { label: "Wallet", value: "Wallet" },
    ], initialValue: "All" },
    { name: "referralOnly", label: "Referral-only", type: "switch", initialValue: false },
    { name: "expiresOn", label: "Expires on (YYYY-MM-DD)", required: true },
    { name: "status", label: "Status", type: "select", options: [
      { label: "Active", value: "Active" }, { label: "Expired", value: "Expired" },
    ], required: true, initialValue: "Active" },
  ];

  return (
    <CrudTable
      title="Discount Management"
      description="Order-wise, product-wise, pin-code-wise, payment-mode-wise, and referral discounts — all in one place."
      data={data}
      loading={status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="Add discount"
      onCreate={(values) => dispatch(createDiscount(values))}
      onUpdate={(id, values) => dispatch(updateDiscount({ id, payload: values }))}
      onDelete={(id) => dispatch(deleteDiscount(id))}
    />
  );
}
