import { useEffect } from "react";
import { Tag } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CrudTable from "../components/CrudTable";
import { fetchCategories, createCategory, updateCategory, deleteCategory } from "../redux/slices/catalogSlice";

export default function Categories() {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.catalog);

  useEffect(() => {
    dispatch(fetchCategories({ page: 1, pageSize: 50 }));
  }, [dispatch]);

  const columns = [
    { title: "Category", dataIndex: "name", key: "name" },
    { title: "Products", dataIndex: "products", key: "products" },
    { title: "Sort Order", dataIndex: "sortOrder", key: "sortOrder", width: 110 },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={v === "Active" ? "success" : "default"}>{v}</Tag>,
    },
  ];

  const fields = [
    { name: "name", label: "Category name", required: true },
    { name: "sortOrder", label: "Sort order", type: "number", required: true },
    { name: "status", label: "Status", type: "select", options: [
      { label: "Active", value: "Active" }, { label: "Inactive", value: "Inactive" },
    ], required: true, initialValue: "Active" },
  ];

  return (
    <CrudTable
      title="Category Management"
      description="Organize the catalog into browsable categories shown in the app and site."
      data={categories.data}
      loading={categories.status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="Add category"
      onCreate={(values) => dispatch(createCategory({ ...values, products: 0 }))}
      onUpdate={(id, values) => dispatch(updateCategory({ id, payload: values }))}
      onDelete={(id) => dispatch(deleteCategory(id))}
    />
  );
}
