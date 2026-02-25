import { useEffect } from 'react';
import './MovieDetailModal.css';

const PLACEHOLDER_POSTER = 'https://via.placeholder.com/300x450/1a1a1a/666?text=No+Poster';

export function MovieDetailModal({ movie, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!movie) return null;

  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : PLACEHOLDER_POSTER;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-body">
          <div className="modal-poster-wrap">
            <img src={poster} alt={movie.Title} className="modal-poster" />
          </div>
          <div className="modal-info">
            <h2 id="modal-title" className="modal-title">{movie.Title}</h2>
            <div className="modal-meta">
              {movie.Year && <span>{movie.Year}</span>}
              {movie.Rated && movie.Rated !== 'N/A' && <span>Rated: {movie.Rated}</span>}
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <span className="modal-rating">★ {movie.imdbRating}</span>
              )}
            </div>
            {movie.Genre && movie.Genre !== 'N/A' && (
              <p className="modal-genre"><strong>Genre:</strong> {movie.Genre}</p>
            )}
            {movie.Actors && movie.Actors !== 'N/A' && (
              <p className="modal-actors"><strong>Actors:</strong> {movie.Actors}</p>
            )}
            {movie.Plot && movie.Plot !== 'N/A' && (
              <p className="modal-plot">{movie.Plot}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
