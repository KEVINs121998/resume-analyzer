function colorFor(v) {
  if (v == null) return "#9ca3af";
  if (v >= 75) return "#16a34a";
  if (v >= 50) return "#d97706";
  return "#dc2626";
}

export default function ScoreBadge({ value, label }) {
  const v = typeof value === "number" ? value : null;
  return (
    <div className="score-badge" style={{ borderColor: colorFor(v) }}>
      <span className="score-badge-value" style={{ color: colorFor(v) }}>
        {v ?? "—"}
      </span>
      {label && <span className="score-badge-label">{label}</span>}
    </div>
  );
}
