import { Layout, Input, Badge, Avatar, Dropdown, Tag } from "antd";
import {
  SearchOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/slices/authSlice";

const { Header: AntHeader } = Layout;

export default function Header() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleMenuClick = async ({ key }) => {
    if (key === "logout") {
      await dispatch(logout());
      navigate("/login", { replace: true });
    }
  };

  const menuItems = [
    { key: "profile", icon: <UserOutlined />, label: "My Profile" },
    { key: "settings", icon: <SettingOutlined />, label: "Settings" },
    { type: "divider" },
    { key: "logout", icon: <LogoutOutlined />, label: "Log out", danger: true },
  ];

  return (
    <AntHeader
      style={{
        background: "transparent",
        padding: "20px 28px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        height: "auto",
      }}
    >
      <Input
        prefix={<SearchOutlined style={{ color: "#98A2B3" }} />}
        placeholder="Search"
        suffix={<Tag style={{ marginRight: 0, background: "#0B1220", color: "#fff", border: "none" }}>⌘ + Space</Tag>}
        style={{ maxWidth: 420, borderRadius: 12 }}
      />

      <div style={{ flex: 1 }} />

      <Badge dot offset={[-2, 2]}>
        <BellOutlined style={{ fontSize: 18, cursor: "pointer" }} />
      </Badge>

      <Dropdown menu={{ items: menuItems, onClick: handleMenuClick }} trigger={["click"]} placement="bottomRight">
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
          <Avatar src={user?.avatar} icon={!user?.avatar && <UserOutlined />} size={40} />
          <div style={{ lineHeight: 1.3 }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{user?.name || "Guest"}</div>
            <div style={{ fontSize: 12, color: "#98A2B3" }}>{user?.email}</div>
          </div>
        </div>
      </Dropdown>
    </AntHeader>
  );
}
