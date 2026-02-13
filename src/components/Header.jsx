const Header = ({ total, active, completed }) => {
  return (
    <header className="header">
      <h1 className="title">Tasks</h1>
      <p className="subtitle">Daily Log</p>
      <div className="stats">
        <div className="stat">
          <span className="stat-label">Total</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Active</span>
          <span className="stat-value">{active}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Done</span>
          <span className="stat-value">{completed}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
