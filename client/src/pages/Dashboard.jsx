import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  const fetchTodos = async () => {
    try {
      const res = await api.get("/api/todos");
      setTodos(res.data);
    } catch {
      window.location.href = "/";
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;
    await api.post("/api/todos", { title });
    setTitle("");
    fetchTodos();
  };

  const toggleTodo = async (todo) => {
    await api.put(`/api/todos/${todo._id}`, {
      completed: !todo.completed,
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await api.delete(`/api/todos/${id}`);
    fetchTodos();
  };

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setEditingTitle(todo.title);
  };

  const saveEdit = async (id) => {
    if (!editingTitle.trim()) return;
    await api.put(`/api/todos/${id}`, { title: editingTitle });
    setEditingId(null);
    setEditingTitle("");
    fetchTodos();
  };

  const logout = async () => {
    await api.post("/api/auth/logout");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 flex items-center justify-center">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">My Todos</h1>
          <button
            onClick={logout}
            className="text-sm text-red-500 hover:underline"
          >
            Logout
          </button>
        </div>

        {/* Add Todo */}
        <div className="flex gap-2 mb-6">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <button
            onClick={addTodo}
            className="bg-blue-600 text-white px-5 rounded-xl hover:bg-blue-700 transition"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo._id}
              className="flex justify-between items-center bg-gray-50 px-4 py-3 rounded-xl shadow-sm"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo)}
                  className="w-5 h-5 accent-blue-600"
                />

                {editingId === todo._id ? (
                  <input
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    className="border rounded-lg px-2 py-1"
                  />
                ) : (
                  <span
                    className={`${
                      todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {todo.title}
                  </span>
                )}
              </div>

              <div className="flex gap-3 text-sm">
                {editingId === todo._id ? (
                  <button
                    onClick={() => saveEdit(todo._id)}
                    className="text-green-600 hover:underline"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => startEdit(todo)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
