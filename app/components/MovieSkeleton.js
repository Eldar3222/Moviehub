export default function MovieSkeleton() {
  return (
    <div style={{ width: "150px" }}>
      <div
        style={{
          width: "100%",
          height: "225px",
          background: "#e5e7eb",
          borderRadius: "8px",
          marginBottom: "8px"
        }}
      />
      <div
        style={{
          height: "14px",
          width: "80%",
          background: "#e5e7eb",
          borderRadius: "4px"
        }}
      />
    </div>
  );
}
