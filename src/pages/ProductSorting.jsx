import { useEffect, useState } from "react";
import { Card, Typography, Button, Tag, message, Select } from "antd";
import { HolderOutlined, SaveOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { fetchProducts, reorderProducts, fetchCategories } from "../redux/slices/catalogSlice";

const { Title } = Typography;

function SortableRow({ item, index }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "12px 14px",
        borderRadius: 12,
        border: "1px solid #EDEFF3",
        marginBottom: 8,
        background: "#fff",
      }}
    >
      <span {...attributes} {...listeners} style={{ cursor: "grab", color: "#98A2B3", display: "flex" }}>
        <HolderOutlined />
      </span>
      <span style={{ width: 28, color: "#98A2B3", fontSize: 13 }}>{index + 1}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600 }}>{item.name}</div>
        <div style={{ fontSize: 12, color: "#98A2B3" }}>{item.category}</div>
      </div>
      <Tag color={item.status === "Active" ? "success" : "default"}>{item.status}</Tag>
    </div>
  );
}

export default function ProductSorting() {
  const dispatch = useDispatch();
  const { products, categories } = useSelector((state) => state.catalog);
  const [items, setItems] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState(null);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts({ page: 1, pageSize: 100 }));
    dispatch(fetchCategories({ page: 1, pageSize: 50 }));
  }, [dispatch]);

  useEffect(() => {
    const filtered = categoryFilter
      ? products.data.filter((p) => p.category === categoryFilter)
      : products.data;
    setItems([...filtered].sort((a, b) => a.sortOrder - b.sortOrder));
    setDirty(false);
  }, [products.data, categoryFilter]);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setItems((prev) => {
      const oldIndex = prev.findIndex((i) => i.id === active.id);
      const newIndex = prev.findIndex((i) => i.id === over.id);
      return arrayMove(prev, oldIndex, newIndex);
    });
    setDirty(true);
  };

  const handleSave = async () => {
    await dispatch(reorderProducts(items.map((i) => i.id)));
    message.success("New sort order saved.");
    setDirty(false);
  };

  return (
    <Card bordered={false}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
        <div>
          <Title level={4} style={{ margin: 0 }}>Product Sorting</Title>
          <div style={{ color: "#98A2B3", fontSize: 13, marginTop: 4 }}>
            Drag to control the display order customers see in the app and web listings.
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Select
            allowClear
            placeholder="Filter by category"
            style={{ width: 220 }}
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={categories.data.map((c) => ({ label: c.name, value: c.name }))}
          />
          <Button type="primary" icon={<SaveOutlined />} disabled={!dirty} onClick={handleSave}>
            Save order
          </Button>
        </div>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          {items.map((item, index) => (
            <SortableRow key={item.id} item={item} index={index} />
          ))}
        </SortableContext>
      </DndContext>
    </Card>
  );
}
