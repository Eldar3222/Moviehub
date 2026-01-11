"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  function removeFavorite(id) {
    const updated = favorites.filter(movie => movie.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  }

  return (
    <main style={{ padding: "24px" }}>
      <h1>⭐ Favorite Movies</h1>

      {favorites.length === 0 && (
        <p style={{ marginTop: "20px" }}>
          You don’t have any favorite movies yet.
        </p>
      )}

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px"
        }}
      >
        {favorites.map(movie => (
          <div key={movie.id} style={{ width: "150px" }}>
            <Link href={`/movie/${movie.id}`}>
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </Link>

            <p style={{ marginTop: "8px", fontSize: "14px" }}>
              {movie.title}
            </p>

            <button
              onClick={() => removeFavorite(movie.id)}
              style={{
                marginTop: "6px",
                padding: "6px 10px",
                fontSize: "12px",
                background: "#7c2d12",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
