// src/pages/DashboardPage.js
import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function DashboardPage() {
  const { user, showMessage } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      showMessage("error", "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line
  }, []);

  const handleCreateOrUpdate = async (data) => {
    try {
      if (editingTask) {
        const res = await api.put(`/tasks/${editingTask._id}`, data);
        setTasks((prev) =>
          prev.map((t) => (t._id === editingTask._id ? res.data.task : t))
        );
        showMessage("success", "Task updated");
        setEditingTask(null);
      } else {
        const res = await api.post("/tasks", data);
        setTasks((prev) => [...prev, res.data.task]);
        showMessage("success", "Task created");
      }
    } catch (err) {
      showMessage("error", "Task save failed");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      showMessage("success", "Task deleted");
    } catch {
      showMessage("error", "Failed to delete task");
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const res = await api.put(`/tasks/${task._id}`, {
        completed: !task.completed,
      });
      setTasks((prev) =>
        prev.map((t) => (t._id === task._id ? res.data.task : t))
      );
    } catch {
      showMessage("error", "Failed to update status");
    }
  };

  return (
    <div className="page">
      <h2>Welcome, {user?.name}</h2>
      <p>
        You are logged in as <strong>{user?.role}</strong>.
      </p>

      <div className="grid">
        <TaskForm onSubmit={handleCreateOrUpdate} editingTask={editingTask} />
        <div>{loading ? <p>Loading tasks...</p> : (
          <TaskList
            tasks={tasks}
            onEdit={setEditingTask}
            onDelete={handleDelete}
            onToggleComplete={handleToggleComplete}
          />
        )}</div>
      </div>
    </div>
  );
}
