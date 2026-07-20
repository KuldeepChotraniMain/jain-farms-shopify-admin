import { useEffect } from "react";
import { Tag } from "antd";
import { useDispatch, useSelector } from "react-redux";
import CrudTable from "../components/CrudTable";
import { fetchPincodes, createPincode, updatePincode, deletePincode } from "../redux/slices/pincodeSlice";

export default function PinCodes() {
  const dispatch = useDispatch();
  const { data, status } = useSelector((state) => state.pincodes);

  useEffect(() => {
    dispatch(fetchPincodes());
  }, [dispatch]);

  const columns = [
    { title: "Pin Code", dataIndex: "pincode", key: "pincode" },
    { title: "City", dataIndex: "city", key: "city" },
    { title: "Zone", dataIndex: "zone", key: "zone" },
    {
      title: "Serviceable",
      dataIndex: "serviceable",
      key: "serviceable",
      render: (v) => <Tag color={v ? "success" : "error"}>{v ? "Yes" : "No"}</Tag>,
    },
    { title: "Cut Off Time", dataIndex: "cutOffTime", key: "cutOffTime" },
    { title: "Slot Interval", dataIndex: "slotIntervalMins", key: "slotIntervalMins", render: (v) => `${v} min` },
  ];

  const fields = [
    { name: "pincode", label: "Pin code", required: true },
    { name: "city", label: "City", required: true },
    { name: "zone", label: "Delivery zone", type: "select", options: [
      { label: "Zone A", value: "Zone A" }, { label: "Zone B", value: "Zone B" }, { label: "Zone C", value: "Zone C" },
    ], required: true },
    { name: "serviceable", label: "Serviceable", type: "switch", initialValue: true },
    {
      name: "cutOffTime",
      label: "Cut-off time (orders after this ship next day)",
      type: "select",
      required: true,
      options: ["18:00", "19:00", "20:00", "21:00", "21:30", "22:00", "22:30"].map((t) => ({ label: t, value: t })),
    },
    { name: "slotIntervalMins", label: "Delivery slot interval (minutes)", type: "number", required: true },
  ];

  return (
    <CrudTable
      title="Pin Code Management"
      description="Control serviceable areas, delivery zones, and the daily order cut-off time per pin code."
      data={data}
      loading={status === "loading"}
      columns={columns}
      fields={fields}
      addButtonLabel="Add pin code"
      onCreate={(values) => dispatch(createPincode(values))}
      onUpdate={(id, values) => dispatch(updatePincode({ id, payload: values }))}
      onDelete={(id) => dispatch(deletePincode(id))}
    />
  );
}
