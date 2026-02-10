function App() {
  const filter = "all";
  const filteredTodos = [];

  return (
    <main className="container">
      <header className="header">
        <h1 className="title">Tasks</h1>
        <p className="subtitle">Daily Log</p>
        <div className="stats">
          <div className="stat">
            <span className="stat-label">Total</span>
            <span className="stat-value">0</span>
          </div>
          <div className="stat">
            <span className="stat-label">Active</span>
            <span className="stat-value">0</span>
          </div>
          <div className="stat">
            <span className="stat-label">Done</span>
            <span className="stat-value">0</span>
          </div>
        </div>
      </header>

      <div className="input-section">
        <form className="input-form">
          <div className="input-wrapper">
            <input
              type="text"
              className="todo-input"
              placeholder="Add a new task..."
              value={""}
            />
          </div>
        </form>
      </div>

      <div className="filters">
        <button className={`filter-btn ${filter ? "active" : ""}`}>All</button>
        <button className={`filter-btn ${filter ? "active" : ""}`}>
          Active
        </button>
        <button className={`filter-btn ${filter ? "active" : ""}`}>
          Completed
        </button>
      </div>

      {filteredTodos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">—</div>
          <p className="empty-text">
            {filter === "completed"
              ? "No completed tasks yet"
              : filter === "active"
                ? "No active tasks"
                : "No tasks yet. Start by adding one above."}
          </p>
        </div>
      ) : (
        <div className="todos-list">
          {filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className={`todo-item ${todo.completed ? "completed" : ""}`}
            >
              <label className="checkbox-wrapper">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={todo.completed}
                />
                <span className="checkmark"></span>
              </label>
              <div className="todo-content">
                <div className="todo-text">{todo.text}</div>
                <div className="todo-date">
                  {new Date(todo.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
              <button className="delete-btn" aria-label="Delete task">
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default App;
