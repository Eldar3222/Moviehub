"use client";

export default function MovieError({ error, reset }) {
  return (
    <main
      style={{
        padding: "24px",
        background: "#0f172a",
        minHeight: "100vh",
        color: "white",
        textAlign: "center"
      }}
    >
      <h2>⚠️ Failed to load movie</h2>
      <p style={{ opacity: 0.7 }}>{error.message}</p>

      <button
        onClick={reset}
        style={{
          marginTop: "20px",
          padding: "10px 16px",
          background: "#1e293b",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Try again
      </button>
    </main>
  );
}
