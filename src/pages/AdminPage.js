
import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function AdminPage() {
  const { showMessage } = useAuth();
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);

  const fetchAdminData = async () => {
    try {
      const [uRes, tRes] = await Promise.all([
        api.get("/admin/users"),
        api.get("/admin/tasks"),
      ]);
      setUsers(uRes.data.users || uRes.data);
      setTasks(tRes.data.tasks || tRes.data);
    } catch (err) {
      showMessage("error", "Failed to load admin data");
    }
  };

  useEffect(() => {
    fetchAdminData();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="page">
      <h2>Admin Panel</h2>

      <div className="grid">
        <div className="card">
          <h3>All Users</h3>
          {!users.length && <p>No users found.</p>}
          <ul>
            {users.map((u) => (
              <li key={u._id}>
                <strong>{u.name}</strong> ({u.email}) – role: {u.role}
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3>All Tasks</h3>
          {!tasks.length && <p>No tasks found.</p>}
          <ul>
            {tasks.map((t) => (
              <li key={t._id}>
                <strong>{t.title}</strong> – owner: {t.ownerId}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
