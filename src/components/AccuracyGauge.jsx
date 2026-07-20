import { palette } from "../theme";

// Decorative semicircle "spike" gauge, echoing the reference dashboard.
// Purely presentational: `value` (0-100) only drives the label + how many
// spikes render in the accent color vs the muted color.
export default function AccuracyGauge({ value = 0, label = "Completed Accuracy" }) {
  const spikeCount = 60;
  const radius = 120;
  const center = 140;
  const activeSpikes = Math.round((value / 100) * spikeCount);

  const spikes = Array.from({ length: spikeCount }).map((_, i) => {
    const angle = Math.PI - (i / (spikeCount - 1)) * Math.PI; // 180deg -> 0deg
    const len = 10 + (i % 4 === 0 ? 10 : i % 2 === 0 ? 6 : 3);
    const x1 = center + radius * Math.cos(angle);
    const y1 = center - radius * Math.sin(angle);
    const x2 = center + (radius + len) * Math.cos(angle);
    const y2 = center - (radius + len) * Math.sin(angle);
    const isActive = i < activeSpikes;
    const color = isActive
      ? i % 3 === 0
        ? palette.rose
        : palette.mint
      : "#E3E6EC";

    return (
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    );
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width={280} height={165} viewBox="0 0 280 150">
        <path
          d={`M ${center - radius} ${center} A ${radius} ${radius} 0 0 1 ${center + radius} ${center}`}
          fill={palette.mintSoft}
          opacity={0.5}
        />
        {spikes}
      </svg>
      <div style={{ marginTop: -30, textAlign: "center" }}>
        <div style={{ fontSize: 14, color: "#667085" }}>{label}</div>
        <div style={{ fontSize: 32, fontWeight: 700, color: "#101828" }}>{value}</div>
      </div>
    </div>
  );
}
