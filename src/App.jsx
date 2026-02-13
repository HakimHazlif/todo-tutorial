import "./App.css";
import EmptyList from "./components/EmptyList";
import TodoList from "./components/TodoList";
import TodoForm from "./components/forms/TodoForm";
import Header from "./components/Header";
import Filters from "./components/filters";
import { useEffect, useState } from "react";

function App() {
  // let filter = "all";
  const [filter, setFilter] = useState("all");
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("todos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [filteredTodos, setFilteredTodos] = useState(todos);

  function handleChangeFilter(flt) {
    setFilter(flt);
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    filteredTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  const activeTodos = todos?.filter((doto) => !doto.completed);
  const completedTodos = todos?.filter((doto) => doto.completed);

  function addTodo(newTodo) {
    function addNew(prev) {
      return [...prev, newTodo];
    }

    setTodos(addNew);

    if (filter !== "completed") setFilteredTodos(addNew);
  }

  function filterActiveTods() {
    setFilteredTodos(activeTodos);
  }

  function filterCompletedTodos() {
    setFilteredTodos(completedTodos);
  }

  function getBackAllTodos() {
    setFilteredTodos(todos);
  }

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <main className="container">
      <Header
        total={todos?.length}
        completed={completedTodos?.length}
        active={activeTodos?.length}
      />

      <div className="input-section">
        <TodoForm filter={filter} addTodo={addTodo} />
      </div>

      <Filters
        filter={filter}
        handleChangeFilter={handleChangeFilter}
        filterActiveTods={filterActiveTods}
        filterCompletedTodos={filterCompletedTodos}
        getBackAllTodos={getBackAllTodos}
      />

      {filteredTodos.length === 0 ? (
        <EmptyList filter={filter} />
      ) : (
        <TodoList
          todos={filteredTodos}
          deleteTodo={deleteTodo}
          setTodos={setTodos}
        />
      )}
    </main>
  );
}

export default App;
