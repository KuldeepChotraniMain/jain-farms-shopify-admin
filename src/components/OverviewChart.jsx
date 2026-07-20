import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { palette } from "../theme";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "#0B1220",
        color: "#fff",
        padding: "10px 14px",
        borderRadius: 10,
        textAlign: "center",
        boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
      }}
    >
      <div style={{ fontWeight: 600, fontSize: 13 }}>{label}</div>
      <div style={{ fontSize: 12, color: "#98A2B3" }}>Value: {payload[0].value}</div>
    </div>
  );
}

export default function OverviewChart({ data = [] }) {
  return (
    <ResponsiveContainer width="100%" height={330}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="overviewFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.mint} stopOpacity={0.35} />
            <stop offset="100%" stopColor={palette.mint} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="4 6" stroke="#EDEFF3" />
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#98A2B3", fontSize: 12 }}
        />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: "#98A2B3", fontSize: 12 }} />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="value"
          stroke={palette.mint}
          strokeWidth={2.5}
          fill="url(#overviewFill)"
          activeDot={{ r: 5, fill: palette.mint, stroke: "#fff", strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
