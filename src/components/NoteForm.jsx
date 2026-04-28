import { useState } from "react";

export default function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!title || !content) return;

    onAdd({
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toLocaleString(),
    });

    setTitle("");
    setContent("");
  };

  return (
  <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
    <input
      placeholder="Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      style={{ padding: "10px", borderRadius: "5px" }}
    />

    <input
      placeholder="Content"
      value={content}
      onChange={(e) => setContent(e.target.value)}
      style={{ padding: "10px", borderRadius: "5px" }}
    />

    <button
      onClick={handleSubmit}
      style={{
        background: "#38bdf8",
        border: "none",
        padding: "10px",
        borderRadius: "5px",
        cursor: "pointer"
      }}
    >
      Add Note
    </button>
  </div>
)};