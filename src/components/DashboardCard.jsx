export default function DashboardCard({ title, value, icon, tone = 'primary' }) {
  return (
    <div className={`dashboard-card ${tone}`}>
      <div className="dashboard-card-icon">{icon}</div>
      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}
