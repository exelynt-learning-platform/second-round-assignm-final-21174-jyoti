import React from "react";

export default function ChatMessage({ role, content }) {
  return (
    <div className={role === "user" ? "msg user" : "msg ai"}>
      <p>{content}</p>
    </div>
  );
}