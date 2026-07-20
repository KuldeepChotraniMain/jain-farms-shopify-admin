import { useEffect } from "react";
import { Tag } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CrudTable from "../components/CrudTable";
import { fetchCampaigns, createCampaign, updateCampaign, deleteCampaign } from "../redux/slices/campaignsSlice";

const STATUS_COLOR = { Live: "success", Scheduled: "warning", Ended: "default" };

export default function Marketing() {
  const dispatch = useDispatch();
  const { data, status } = useSelector((state) => state.campaigns);

  useEffect(() => {
    dispatch(fetchCampaigns());
  }, [dispatch]);

  const columns = [
    { title: "Campaign", dataIndex: "name", key: "name" },
    { title: "Channel", dataIndex: "channel", key: "channel" },
    { title: "Audience", dataIndex: "audience", key: "audience" },
    { title: "Start", dataIndex: "startDate", key: "startDate" },
    { title: "End", dataIndex: "endDate", key: "endDate" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={STATUS_COLOR[v]}>{v}</Tag>,
    },
  ];

  const fields = [
    { name: "name", label: "Campaign name", required: true },
    { name: "channel", label: "Channel", type: "select", options: [
      { label: "Push", value: "Push" }, { label: "Email + SMS", value: "Email + SMS" },
      { label: "Push + Email", value: "Push + Email" }, { label: "In-app", value: "In-app" },
    ], required: true },
    { name: "audience", label: "Audience", required: true },
    { name: "startDate", label: "Start date (YYYY-MM-DD)", required: true },
    { name: "endDate", label: "End date (YYYY-MM-DD)", required: true },
    { name: "status", label: "Status", type: "select", options: [
      { label: "Scheduled", value: "Scheduled" }, { label: "Live", value: "Live" }, { label: "Ended", value: "Ended" },
    ], required: true, initialValue: "Scheduled" },
  ];

  return (
    <CrudTable
      title="Marketing Tools"
      description="Plan and track cross-channel campaigns — pushes, email/SMS blasts, and in-app promos."
      data={data}
      loading={status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="New campaign"
      onCreate={(values) => dispatch(createCampaign(values))}
      onUpdate={(id, values) => dispatch(updateCampaign({ id, payload: values }))}
      onDelete={(id) => dispatch(deleteCampaign(id))}
    />
  );
}
