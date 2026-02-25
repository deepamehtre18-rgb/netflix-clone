import './MovieCard.css';

const PLACEHOLDER_POSTER = 'https://via.placeholder.com/300x450/1a1a1a/666?text=No+Poster';

export function MovieCard({ movie, onClick }) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : PLACEHOLDER_POSTER;

  return (
    <button
      type="button"
      className="movie-card"
      onClick={() => onClick(movie)}
      aria-label={`View details for ${movie.Title}`}
    >
      <div className="movie-card-poster-wrap">
        <img src={poster} alt={movie.Title} className="movie-card-poster" loading="lazy" />
        <div className="movie-card-overlay">
          <span className="movie-card-year">{movie.Year}</span>
        </div>
      </div>
      <h3 className="movie-card-title">{movie.Title}</h3>
    </button>
  );
}
