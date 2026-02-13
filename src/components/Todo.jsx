import { useState } from "react";
import Button from "./buttons/Button";

const Todo = ({ todo, deleteTodo, setTodos }) => {
  const { id, completed, text, createdAt } = todo;
  const [isChecked, setIsChecked] = useState(completed);

  function handleOnChange(e) {
    const isChecked = e.target.checked;
    setIsChecked(isChecked);
    toggleTodoCompleted(isChecked);
  }

  function toggleTodoCompleted(isChecked) {
    setTodos((prev) =>
      prev.map((obj) => {
        if (obj.id === id) {
          todo.completed = isChecked;
          return obj;
        }

        return obj;
      }),
    );
  }

  return (
    <div key={id} className={`todo-item ${completed ? "completed" : ""}`}>
      <label className="checkbox-wrapper">
        <input
          type="checkbox"
          className="checkbox"
          checked={isChecked}
          onChange={handleOnChange}
        />
        <span className="checkmark"></span>
      </label>
      <div className="todo-content">
        <div className="todo-text">{text}</div>
        <div className="todo-date">
          {new Date(createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
      <Button
        className="delete-btn"
        aria-label="Delete task"
        handleOnClick={() => deleteTodo(id)}
      >
        ×
      </Button>
    </div>
  );
};

export default Todo;
