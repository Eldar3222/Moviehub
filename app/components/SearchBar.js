"use client";

import { useState } from "react";
import { searchMovies } from "@/lib/tmdb";

export default function SearchBar({
  onResults,
  onStartSearch,
  onClearSearch
}) {
  const [query, setQuery] = useState("");
  const [debounceTimer, setDebounceTimer] = useState(null);

  function handleInputChange(e) {
    const value = e.target.value;
    setQuery(value);

    if (!value) {
      onClearSearch();
      return;
    }

    onStartSearch();

    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    const timer = setTimeout(async () => {
      const data = await searchMovies(value);
      onResults(data.results || []);
    }, 500);

    setDebounceTimer(timer);
  }

  return (
    <input
      type="text"
      placeholder="Search movie..."
      value={query}
      onChange={handleInputChange}
      style={{
        padding: "8px",
        width: "220px",
        marginBottom: "20px"
      }}
    />
  );
}
