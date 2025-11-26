const API = "http://127.0.0.1:8000";

export const getTodos = async () =>
    (await fetch(`${API}/todos`)).json();

export const addTodo = async (task) =>
    (await fetch(`${API}/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task })
    })).json();

export const toggleTodo = async (id) =>
    await fetch(`${API}/todos/${id}`, { method: "PUT" });

export const deleteTodo = async (id) =>
    await fetch(`${API}/todos/${id}`, { method: "DELETE" });
