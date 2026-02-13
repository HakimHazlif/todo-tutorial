const EmptyList = ({ filter }) => {
  return (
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
  );
};

export default EmptyList;
