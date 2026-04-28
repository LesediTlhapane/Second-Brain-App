import { useState } from "react";

export default function Home() {
  const [nodes, setNodes] = useState([]);
  const [draggingId, setDraggingId] = useState(null);

  const addNode = () => {
    const newNode = {
      id: Date.now(),
      text: "Thought",
      x: window.innerWidth / 2 + Math.random() * 200 - 100,
      y: window.innerHeight / 2 + Math.random() * 200 - 100,
    };

    setNodes([...nodes, newNode]);
  };

  const handleMouseDown = (id) => {
    setDraggingId(id);
  };

  const handleMouseUp = () => {
    setDraggingId(null);
  };

  const handleMouseMove = (e) => {
    if (draggingId === null) return;

    setNodes((prev) =>
      prev.map((node) =>
        node.id === draggingId
          ? { ...node, x: e.clientX, y: e.clientY }
          : node
      )
    );
  };

  // center node position
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={{
        background: "#020617",
        height: "100vh",
        position: "relative",
      }}
    >
      <button
        onClick={addNode}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 10,
          padding: "10px",
          background: "#38bdf8",
          border: "none",
          borderRadius: "5px",
        }}
      >
        + Add Thought
      </button>

      {/* SVG Lines */}
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
        }}
      >
        {nodes.map((node) => (
          <line
            key={node.id}
            x1={centerX}
            y1={centerY}
            x2={node.x}
            y2={node.y}
            stroke="#38bdf8"
            strokeWidth="2"
          />
        ))}
      </svg>

      {/* CENTER NODE */}
      <div
        style={{
          position: "absolute",
          top: centerY,
          left: centerX,
          transform: "translate(-50%, -50%)",
          background: "#facc15",
          padding: "20px",
          borderRadius: "12px",
          fontWeight: "bold",
          zIndex: 2,
        }}
      >
        MAIN IDEA
      </div>

      {/* THOUGHT NODES */}
      {nodes.map((node) => (
        <div
          key={node.id}
          onMouseDown={() => handleMouseDown(node.id)}
          style={{
            position: "absolute",
            top: node.y,
            left: node.x,
            transform: "translate(-50%, -50%)",
            background: "#1e293b",
            color: "white",
            padding: "12px",
            borderRadius: "10px",
            cursor: "grab",
            zIndex: 2,
          }}
        >
          {node.text}
        </div>
      ))}
    </div>
  );
}