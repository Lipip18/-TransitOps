import "./StatCard.css";

const toneStyles = {
  blue: { bg: "#eff6ff", color: "#2563eb" },
  green: { bg: "#ecfdf5", color: "#059669" },
  amber: { bg: "#fffbeb", color: "#d97706" },
  red: { bg: "#fef2f2", color: "#dc2626" },
  purple: { bg: "#f5f3ff", color: "#7c3aed" },
  cyan: { bg: "#ecfeff", color: "#0891b2" },
  ink: { bg: "#eff6ff", color: "#2563eb" },
  teal: { bg: "#ecfeff", color: "#0891b2" },
};

function KPIcard({ title, value, icon, tone = "blue", sub, trend, trendUp }) {
  const palette = toneStyles[tone] || toneStyles.blue;

  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div
          className="stat-icon"
          style={{ background: palette.bg, color: palette.color }}
        >
          {icon}
        </div>
        {trend && (
          <span className={`stat-trend ${trendUp ? "up" : "down"}`}>{trend}</span>
        )}
      </div>
      <div className="stat-info">
        <h2>{value}</h2>
        <h4>{title}</h4>
        {sub && <small>{sub}</small>}
      </div>
    </div>
  );
}

export default KPIcard;
