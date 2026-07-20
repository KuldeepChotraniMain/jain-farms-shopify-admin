import { useEffect } from "react";
import { Tag, Typography, Button } from "antd";
import { SortAscendingOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CrudTable from "../components/CrudTable";
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  fetchCategories,
} from "../redux/slices/catalogSlice";

export default function Products() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, categories } = useSelector((state) => state.catalog);

  useEffect(() => {
    dispatch(fetchProducts({ page: 1, pageSize: 10 }));
    dispatch(fetchCategories({ page: 1, pageSize: 50 }));
  }, [dispatch]);

  const categoryOptions = categories.data.map((c) => ({ label: c.name, value: c.name }));

  const columns = [
    { title: "Product", dataIndex: "name", key: "name" },
    { title: "Category", dataIndex: "category", key: "category" },
    { title: "Unit", dataIndex: "unit", key: "unit", width: 70 },
    { title: "Price", dataIndex: "price", key: "price", render: (v) => `₹${v}` },
    { title: "MRP", dataIndex: "mrp", key: "mrp", render: (v) => `₹${v}` },
    { title: "Stock", dataIndex: "stock", key: "stock" },
    { title: "Tax Class", dataIndex: "taxClass", key: "taxClass" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={v === "Active" ? "success" : "default"}>{v}</Tag>,
    },
  ];

  const fields = [
    { name: "name", label: "Product name", required: true },
    { name: "category", label: "Category", type: "select", options: categoryOptions, required: true },
    { name: "unit", label: "Unit", type: "select", options: [
      { label: "kg", value: "kg" }, { label: "pack", value: "pack" }, { label: "ltr", value: "ltr" }, { label: "pc", value: "pc" },
    ], required: true },
    { name: "price", label: "Selling price (₹)", type: "number", required: true },
    { name: "mrp", label: "MRP (₹)", type: "number", required: true },
    { name: "stock", label: "Stock quantity", type: "number", required: true },
    { name: "taxClass", label: "Tax class", type: "select", options: [
      { label: "5% GST", value: "5% GST" }, { label: "12% GST", value: "12% GST" }, { label: "18% GST", value: "18% GST" },
    ], required: true },
    { name: "status", label: "Status", type: "select", options: [
      { label: "Active", value: "Active" }, { label: "Draft", value: "Draft" },
    ], required: true, initialValue: "Active" },
  ];

  return (
    <CrudTable
      title="Product Management"
      description="Create, edit, price, and stock every product sold across iOS, Android, and web."
      data={products.data}
      loading={products.status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="Add product"
      pagination={{
        current: products.page,
        pageSize: products.pageSize,
        total: products.total,
        onChange: (page, pageSize) => dispatch(fetchProducts({ page, pageSize })),
      }}
      extraToolbar={
        <Button icon={<SortAscendingOutlined />} onClick={() => navigate("/products/sorting")}>
          Sort products
        </Button>
      }
      onCreate={(values) => dispatch(createProduct(values))}
      onUpdate={(id, values) => dispatch(updateProduct({ id, payload: values }))}
      onDelete={(id) => dispatch(deleteProduct(id))}
    />
  );
}
