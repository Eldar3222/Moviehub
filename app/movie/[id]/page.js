import {
  getMovie, getMovieCredits,getMovieVideos,getSimilarMovies} from "@/lib/tmdb";
import BackButton from "@/app/components/BackButton";
import FavoriteButton from "@/app/components/FavoriteButton"



export default async function MoviePage({ params }) {
  const { id } = await params;

  const movie = await getMovie(id);
  const credits = await getMovieCredits(id);
  const videos = await getMovieVideos(id);
  const similar = await getSimilarMovies(id);

  const cast = credits.cast || [];
  const similarMovies = similar.results || [];

  const trailer = videos.results.find(
    video => video.type === "Trailer" && video.site === "YouTube"
  );

  return (
    <main
      style={{
        padding: "24px",
        background: "#0f172a",
        minHeight: "100vh",
        color: "white"
      }}
    >
 <BackButton />

      {movie.backdrop_path && (
        <div
          style={{
            width: "100%",
            height: "300px",
            borderRadius: "12px",
            backgroundSize: "cover",
            backgroundPosition: "center",
            marginBottom: "24px",
            backgroundImage: `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})`
          }}
        />
      )}


      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        {movie.title}
      </h1>


<FavoriteButton movie={movie} />

      <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          style={{
            width: "260px",
            borderRadius: "12px",
            boxShadow: "0 10px 15px rgba(0,0,0,0.3)"
          }}
        />

        <div style={{ color: "#e5e7eb", maxWidth: "600px" }}>
          <p><strong>Release Date:</strong> {movie.release_date}</p>
          <p><strong>Runtime:</strong> {movie.runtime} min</p>

          <p>
            <strong>Genres:</strong>{" "}
            {movie.genres?.map(g => g.name).join(", ")}
          </p>

          <p><strong>Rating:</strong> ⭐ {movie.vote_average}</p>
          <p><strong>Votes:</strong> {movie.vote_count}</p>
          <p><strong>Popularity:</strong> {movie.popularity}</p>
          <p><strong>Budget:</strong> ${movie.budget?.toLocaleString()}</p>

          <p style={{ marginTop: "12px", lineHeight: 1.5 }}>
            <strong>Overview:</strong><br />
            {movie.overview}
          </p>
        </div>
      </div>

 
      {trailer && (
        <>
          <h2 style={{ marginTop: "40px", marginBottom: "16px" }}>
            Trailer
          </h2>

          <div style={{ maxWidth: "800px" }}>
            <iframe
              width="100%"
              height="450"
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title="Movie Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ borderRadius: "12px" }}
            />
          </div>
        </>
      )}


      <h2 style={{ marginTop: "40px", marginBottom: "16px" }}>
        Top Cast
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          overflowX: "auto",
          paddingBottom: "20px"
        }}
      >
        {cast.slice(0, 12).map(actor => (
          <div
            key={actor.id}
            style={{
              width: "120px",
              textAlign: "center",
              color: "#e5e7eb",
              flexShrink: 0
            }}
          >
            <img
              src={
                actor.profile_path
                  ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                  : "https://via.placeholder.com/200x300?text=No+Image"
              }
              alt={actor.name}
              style={{
                width: "100%",
                borderRadius: "8px",
                marginBottom: "8px"
              }}
            />

            <p style={{ fontWeight: "bold", fontSize: "14px" }}>
              {actor.name}
            </p>
            <p style={{ fontSize: "12px", opacity: 0.7 }}>
              as {actor.character}
            </p>
          </div>
        ))}
      </div>

   
      <h2 style={{ marginTop: "40px", marginBottom: "16px" }}>
        Similar Movies
      </h2>

      <div
        style={{
          display: "flex",
          gap: "16px",
          overflowX: "auto",
          paddingBottom: "20px"
        }}
      >
        {similarMovies.slice(0, 10).map(movie => (
          <a
            key={movie.id}
            href={`/movie/${movie.id}`}
            style={{
              textDecoration: "none",
              color: "white",
              width: "150px",
              flexShrink: 0
            }}
          >
            <img
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              alt={movie.title}
              style={{
                width: "100%",
                borderRadius: "8px",
                marginBottom: "8px"
              }}
            />
            <p style={{ fontSize: "14px" }}>{movie.title}</p>
          </a>
        ))}
      </div>
    </main>
  );
}
