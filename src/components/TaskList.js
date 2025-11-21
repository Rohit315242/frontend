
import React from "react";

export default function TaskList({ tasks, onEdit, onDelete, onToggleComplete }) {
  if (!tasks.length) {
    return <p>No tasks yet. Create one above.</p>;
  }

  return (
    <div className="card">
      <h3>Your Tasks</h3>
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task._id} className={task.completed ? "done" : ""}>
            <div>
              <strong>{task.title}</strong>
              {task.description && <p>{task.description}</p>}
              <small>
                Status: {task.completed ? "Completed ✅" : "Pending ⏳"}
              </small>
            </div>
            <div className="task-actions">
              <button onClick={() => onToggleComplete(task)} className="btn-small">
                {task.completed ? "Mark Pending" : "Mark Done"}
              </button>
              <button onClick={() => onEdit(task)} className="btn-small">
                Edit
              </button>
              <button
                onClick={() => onDelete(task._id)}
                className="btn-small btn-danger"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
