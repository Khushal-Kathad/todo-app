import { useEffect, useState } from "react";
import { getTodos, addTodo, toggleTodo, deleteTodo } from "./api";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const loadTodos = async () => setTodos(await getTodos());

  useEffect(() => { loadTodos(); }, []);

  const addTask = async () => {
    if (task.trim()) {
      await addTodo(task);
      setTask("");
      loadTodos();
    }
  };

  return (
    <div style={{ width: "400px", margin: "40px auto", textAlign: "center" }}>
      <h2>📝 Todo App (React + Vite + FastAPI)</h2>

      <input
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ margin: "8px" }}>
            <span
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none"
              }}
              onClick={() => { toggleTodo(todo.id); loadTodos(); }}
            >
              {todo.task}
            </span>
            <button
              style={{ marginLeft: "10px", color: "red" }}
              onClick={() => { deleteTodo(todo.id); loadTodos(); }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
