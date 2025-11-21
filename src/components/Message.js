
import React from "react";

export default function Message({ type, text }) {
  if (!text) return null;
  return (
    <div className={`message ${type === "error" ? "message-error" : "message-success"}`}>
      {text}
    </div>
  );
}
