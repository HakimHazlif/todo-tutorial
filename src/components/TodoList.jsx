import Todo from "./Todo";

const TodoList = ({ todos, deleteTodo, setTodos }) => {
  return (
    <div className="todos-list">
      {todos.map((todo) => (
        <Todo
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          setTodos={setTodos}
        />
      ))}
    </div>
  );
};

export default TodoList;
