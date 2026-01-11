import Link from "next/link";

export default function Header() {
  return (
    <header
      style={{
        padding: "16px",
        background: "#020617",
        color: "white",
        display: "flex",
        gap: "20px"
      }}
    >
      <Link href="/">Home</Link>
      <Link href="/favorites">Favorites</Link>
    </header>
  );
}
