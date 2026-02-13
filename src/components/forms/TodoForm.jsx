import { useState } from "react";

const TodoForm = ({ addTodo }) => {
  const [todoText, setTodoText] = useState("");

  function handleChange(e) {
    const { value } = e.target;
    setTodoText(value);
  }

  function handleSubmition(e) {
    e.preventDefault();

    addTodo({
      id: Math.random() * 10, // 2.5461564
      text: todoText,
      createdAt: new Date(Date.now()), // 1323313546561655
      completed: false,
    });

    setTodoText("");
  }

  return (
    <form className="input-form" onSubmit={handleSubmition}>
      <div className="input-wrapper">
        <input
          type="text"
          className="todo-input"
          placeholder="Add a new task..."
          onChange={handleChange}
          value={todoText}
        />
      </div>
      <button type="submit">Add</button>
    </form>
  );
};

export default TodoForm;
