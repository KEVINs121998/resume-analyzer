function colorFor(v) {
  if (v == null) return "#9ca3af";
  if (v >= 75) return "#16a34a";
  if (v >= 50) return "#d97706";
  return "#dc2626";
}

export default function ScoreBar({ label, value }) {
  const v = typeof value === "number" ? value : 0;
  return (
    <div className="score-bar">
      <div className="score-bar-head">
        <span>{label}</span>
        <strong style={{ color: colorFor(v) }}>{v}</strong>
      </div>
      <div className="score-bar-track">
        <div
          className="score-bar-fill"
          style={{ width: `${v}%`, background: colorFor(v) }}
        />
      </div>
    </div>
  );
}
