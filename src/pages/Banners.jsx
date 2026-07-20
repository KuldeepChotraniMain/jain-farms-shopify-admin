import { useEffect } from "react";
import { Tag, Image } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CrudTable from "../components/CrudTable";
import { fetchBanners, createBanner, updateBanner, deleteBanner } from "../redux/slices/bannersSlice";

export default function Banners() {
  const dispatch = useDispatch();
  const { data, status } = useSelector((state) => state.banners);

  useEffect(() => {
    dispatch(fetchBanners());
  }, [dispatch]);

  const columns = [
    {
      title: "Preview",
      dataIndex: "image",
      key: "image",
      width: 100,
      render: (v) => <Image src={v} width={72} height={40} style={{ objectFit: "cover", borderRadius: 6 }} />,
    },
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Placement", dataIndex: "placement", key: "placement" },
    { title: "Link", dataIndex: "link", key: "link" },
    { title: "Sort Order", dataIndex: "sortOrder", key: "sortOrder", width: 100 },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={v === "Active" ? "success" : "default"}>{v}</Tag>,
    },
  ];

  const fields = [
    { name: "title", label: "Banner title", required: true },
    { name: "image", label: "Image URL", required: true, placeholder: "https://…" },
    { name: "placement", label: "Placement", type: "select", options: [
      { label: "Home Top", value: "Home Top" }, { label: "Home Middle", value: "Home Middle" }, { label: "App Launch", value: "App Launch" },
    ], required: true },
    { name: "link", label: "Deep link / URL", required: true },
    { name: "sortOrder", label: "Sort order", type: "number", required: true },
    { name: "status", label: "Status", type: "select", options: [
      { label: "Active", value: "Active" }, { label: "Paused", value: "Paused" },
    ], required: true, initialValue: "Active" },
  ];

  return (
    <CrudTable
      title="Banners"
      description="Home screen and app-launch banners shown across iOS, Android, and web."
      data={data}
      loading={status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="Add banner"
      onCreate={(values) => dispatch(createBanner(values))}
      onUpdate={(id, values) => dispatch(updateBanner({ id, payload: values }))}
      onDelete={(id) => dispatch(deleteBanner(id))}
    />
  );
}
