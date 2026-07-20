import { Layout, Menu, Button, Segmented } from "antd";
import {
  AppstoreOutlined,
  FileTextOutlined,
  TagsOutlined,
  SortAscendingOutlined,
  TeamOutlined,
  WalletOutlined,
  EnvironmentOutlined,
  BellOutlined,
  MessageOutlined,
  RocketOutlined,
  CarOutlined,
  ShoppingCartOutlined,
  BankOutlined,
  DollarOutlined,
  PictureOutlined,
  PercentageOutlined,
  TruckOutlined,
  BarChartOutlined,
  SunOutlined,
  MoonOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setTheme } from "../redux/slices/uiSlice";

const { Sider } = Layout;

const NAV_ITEMS = [
  { key: "/", icon: <AppstoreOutlined />, label: "Dashboard" },
  {
    key: "catalog",
    label: "Catalog",
    type: "group",
    children: [
      { key: "/products", icon: <TagsOutlined />, label: "Products" },
      { key: "/categories", icon: <FileTextOutlined />, label: "Categories" },
      { key: "/products/sorting", icon: <SortAscendingOutlined />, label: "Product Sorting" },
      { key: "/inventory", icon: <CarOutlined />, label: "Inventory" },
    ],
  },
  {
    key: "sales",
    label: "Sales",
    type: "group",
    children: [
      { key: "/orders", icon: <ShoppingCartOutlined />, label: "Orders" },
      { key: "/customers", icon: <TeamOutlined />, label: "Customers" },
      { key: "/wallet", icon: <WalletOutlined />, label: "Wallet" },
      { key: "/discounts", icon: <PercentageOutlined />, label: "Discounts" },
    ],
  },
  {
    key: "delivery",
    label: "Delivery",
    type: "group",
    children: [
      { key: "/pincodes", icon: <EnvironmentOutlined />, label: "Pin Codes" },
      { key: "/delivery", icon: <TruckOutlined />, label: "Delivery Management" },
    ],
  },
  {
    key: "engagement",
    label: "Engagement",
    type: "group",
    children: [
      { key: "/notifications", icon: <BellOutlined />, label: "Notifications" },
      { key: "/templates", icon: <MessageOutlined />, label: "Message Templates" },
      { key: "/marketing", icon: <RocketOutlined />, label: "Marketing Tools" },
      { key: "/banners", icon: <PictureOutlined />, label: "Banners" },
    ],
  },
  {
    key: "finance",
    label: "Finance",
    type: "group",
    children: [
      { key: "/banking", icon: <BankOutlined />, label: "Banking" },
      { key: "/finance", icon: <DollarOutlined />, label: "Finance" },
      { key: "/tax", icon: <PercentageOutlined />, label: "Tax Management" },
      { key: "/reports", icon: <BarChartOutlined />, label: "Reports" },
    ],
  },
];

// Flat lookup so a nested route (e.g. /products/sorting) still highlights
// the right item even though the Menu only receives top-level keys.
function findSelectedKey(pathname) {
  return pathname;
}

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);

  return (
    <Sider
      width={272}
      style={{
        borderRight: "1px solid var(--sp-border)",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "sticky",
        top: 0,
        padding: "20px 16px",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "4px 8px 20px",
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 9,
            background: "#0B1220",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 700,
          }}
        >
          JF
        </div>
        <span style={{ fontWeight: 700, fontSize: 18 }}>Jain Farms</span>
      </div>

      <Menu
        mode="inline"
        selectedKeys={[findSelectedKey(location.pathname)]}
        items={NAV_ITEMS}
        onClick={({ key }) => navigate(key)}
        style={{ border: "none", flex: 1, background: "transparent" }}
      />



      <Segmented
        block
        style={{ marginTop: 14 }}
        value={theme}
        onChange={(val) => dispatch(setTheme(val))}
        options={[
          { label: (<span><SunOutlined /> Light</span>), value: "light" },
          { label: (<span><MoonOutlined /> Dark</span>), value: "dark" },
        ]}
      />
    </Sider>
  );
}
