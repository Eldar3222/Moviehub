"use client";

import { useEffect, useState } from "react";
import { getPopularMovies } from "@/lib/tmdb";
import Link from "next/link";
import MovieSkeleton from "./components/MovieSkeleton";
import SearchBar from "./components/SearchBar";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [isSearchMode, setIsSearchMode] = useState(false);

  useEffect(() => {
    loadPopularMovies(1);
  }, []);

  async function loadPopularMovies(pageNumber) {
    setLoading(true);
    const data = await getPopularMovies(pageNumber);

    setMovies(prev =>
      pageNumber === 1 ? data.results : [...prev, ...data.results]
    );

    setLoading(false);
  }

  function handleSearchStart() {
    setLoading(true);
    setIsSearchMode(true);
    setNotFound(false);
  }

  function handleSearchResults(results) {
    setMovies(results);
    setNotFound(results.length === 0);
    setLoading(false);
  }

  function handleClearSearch() {
    setIsSearchMode(false);
    setNotFound(false);
    setPage(1);
    loadPopularMovies(1);
  }

  async function handleLoadMore() {
    const nextPage = page + 1;
    setPage(nextPage);
    await loadPopularMovies(nextPage);
  }

  return (
    <main style={{ padding: "24px" }}>
      <h1>Movie Search</h1>

      <SearchBar
        onResults={handleSearchResults}
        onStartSearch={handleSearchStart}
        onClearSearch={handleClearSearch}
      />

      {notFound && <p style={{ color: "red" }}>Nothing found 😕</p>}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px"
        }}
      >
        {loading &&
          Array.from({ length: 12 }).map((_, i) => (
            <MovieSkeleton key={i} />
          ))}

        {!loading &&
          movies.map(movie => (
            <Link
              key={movie.id}
              href={`/movie/${movie.id}`}
              style={{
                width: "150px",
                textDecoration: "none",
                color: "black"
              }}
            >
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                style={{ width: "100%", borderRadius: "8px" }}
              />
              <p style={{ fontSize: "14px" }}>{movie.title}</p>
            </Link>
          ))}
      </div>

      {!isSearchMode && movies.length > 0 && (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <button onClick={handleLoadMore}>
            Load more
          </button>
        </div>
      )}
    </main>
  );
}
