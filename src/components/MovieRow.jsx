import { useRef } from 'react';
import { MovieCard } from './MovieCard';
import './MovieRow.css';

export function MovieRow({ title, movies, onMovieClick }) {
  const rowRef = useRef(null);

  const scroll = (dir) => {
    if (!rowRef.current) return;
    const amount = 320;
    rowRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  if (!movies?.length) return null;

  return (
    <section className="movie-row">
      <div className="movie-row-header">
        <h2 className="movie-row-title">{title}</h2>
        <div className="movie-row-nav">
          <button type="button" className="movie-row-btn" onClick={() => scroll('left')} aria-label="Scroll left">
            ‹
          </button>
          <button type="button" className="movie-row-btn" onClick={() => scroll('right')} aria-label="Scroll right">
            ›
          </button>
        </div>
      </div>
      <div className="movie-row-scroll" ref={rowRef}>
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} onClick={onMovieClick} />
        ))}
      </div>
    </section>
  );
}
