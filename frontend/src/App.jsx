import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Fetch tasks from backend on mount
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setError("");
        const res = await axios.get(`${API_URL}/tasks`);
        setTasks(res.data);
      } catch (err) {
        setError(
          "Could not load tasks. Make sure the backend server is running on port 5000."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Add a new task
  const addTask = async (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Task cannot be empty!");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      const res = await axios.post(`${API_URL}/add`, { text: trimmed });
      setTasks((prev) => [res.data, ...prev]);
      setText("");
    } catch (err) {
      setError(
        err.response?.data?.error || "Failed to add task. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page">
      <section className="card">
        <header className="header">
          <h1>MERN To-Do App</h1>
          <p className="subtitle">Add tasks and save them to MongoDB Atlas</p>
        </header>

        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            className="task-input"
            placeholder="Write a new task..."
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError("");
            }}
            disabled={submitting}
          />
          <button
            type="submit"
            className="add-button"
            disabled={submitting}
          >
            {submitting ? "Adding..." : "Add Task"}
          </button>
        </form>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <div className="list-header">
          <h2>Tasks</h2>
          <span className="task-count">{tasks.length}</span>
        </div>

        {loading ? (
          <p className="state-message">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="state-message">No tasks yet. Add your first task above!</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task._id} className="task-item">
                <span className="task-dot" aria-hidden="true" />
                <span className="task-text">{task.text}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
