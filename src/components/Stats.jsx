export function Stats({ wins, losses, average }) {
  return (
    <div className="stats-bar">
      <div className="stat-item">
        <div className="stat-label">Victoires</div>
        <div className="stat-value">{wins}</div>
      </div>
      <div className="stat-item">
        <div className="stat-label">Défaites</div>
        <div className="stat-value">{losses}</div>
      </div>
      <div className="stat-item">
        <div className="stat-label">Moyenne</div>
        <div className="stat-value">{average.toFixed(1)}</div>
      </div>
    </div>
  );
}
