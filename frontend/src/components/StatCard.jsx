export default function StatCard({ icon, iconBg, label, value, delta, deltaDirection }) {
  return (
    <div className="card stat-card fade-in">
      <div className="icon-badge" style={{ background: iconBg }}>
        {icon}
      </div>
      <div className="label">{label}</div>
      <div className="value mono">{value}</div>
      {delta && (
        <div className={`delta ${deltaDirection === "up" ? "delta-up" : "delta-down"}`}>
          {delta}
        </div>
      )}
    </div>
  );
}
