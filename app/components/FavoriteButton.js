"use client";

import { useEffect, useState } from "react";

export default function FavoriteButton({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const exists = favorites.some(fav => fav.id === movie.id);
    setIsFavorite(exists);
  }, [movie.id]);

  function toggleFavorite() {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFavorite) {
      const updated = favorites.filter(fav => fav.id !== movie.id);
      localStorage.setItem("favorites", JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      favorites.push(movie);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      setIsFavorite(true);
    }
  }

  return (
    <button
      onClick={toggleFavorite}
      style={{
        marginTop: "12px",
        padding: "10px 16px",
        background: isFavorite ? "#7c2d12" : "#1e293b",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
      }}
    >
      {isFavorite ? "★ Remove from Favorites" : "☆ Add to Favorites"}
    </button>
  );
}
