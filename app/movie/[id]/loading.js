export default function LoadingMovie() {
  return (
    <main
      style={{
        padding: "24px",
        background: "#0f172a",
        minHeight: "100vh",
        color: "white"
      }}
    >
      <div
        style={{
          width: "100%",
          height: "300px",
          background: "#1e293b",
          borderRadius: "12px",
          marginBottom: "24px"
        }}
      />

      <div style={{ display: "flex", gap: "24px" }}>
        <div
          style={{
            width: "260px",
            height: "390px",
            background: "#1e293b",
            borderRadius: "12px"
          }}
        />

        <div style={{ flex: 1 }}>
          <div style={{ height: "20px", width: "60%", background: "#1e293b", marginBottom: "12px" }} />
          <div style={{ height: "16px", width: "80%", background: "#1e293b", marginBottom: "8px" }} />
          <div style={{ height: "16px", width: "70%", background: "#1e293b" }} />
        </div>
      </div>
    </main>
  );
}
