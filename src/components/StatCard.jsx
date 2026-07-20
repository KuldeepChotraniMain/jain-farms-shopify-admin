import { Card } from "antd";
import {
  InboxOutlined,
  WarningOutlined,
  AimOutlined,
  FlagOutlined,
  ArrowUpOutlined,
} from "@ant-design/icons";
import { palette } from "../theme";

const ICONS = {
  box: InboxOutlined,
  alert: WarningOutlined,
  target: AimOutlined,
  flag: FlagOutlined,
};

const TONES = {
  mint: { bg: palette.mintSoft, fg: palette.mint },
  rose: { bg: palette.roseSoft, fg: palette.rose },
  amber: { bg: palette.amberSoft, fg: palette.amber },
  violet: { bg: palette.violetSoft, fg: palette.violet },
};

export default function StatCard({ title, value, updatedAt, tone = "mint", icon = "box" }) {
  const Icon = ICONS[icon] || InboxOutlined;
  const { bg, fg } = TONES[tone] || TONES.mint;

  return (
    <Card bordered={false} style={{ height: "100%" }} styles={{ body: { padding: 20 } }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: bg,
              color: fg,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
            }}
          >
            <Icon />
          </span>
          <span style={{ fontSize: 14, color: "#667085", fontWeight: 500 }}>{title}</span>
        </div>
        <ArrowUpOutlined style={{ color: "#98A2B3", transform: "rotate(45deg)" }} />
      </div>

      <div style={{ fontSize: 30, fontWeight: 700, marginTop: 14, color: "#101828" }}>
        {Number(value).toFixed(2)}
      </div>
      <div style={{ fontSize: 12, color: "#98A2B3", marginTop: 4 }}>
        Updated {updatedAt}
      </div>
    </Card>
  );
}
