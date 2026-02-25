import { useState, useEffect, useCallback } from 'react';
import { Navbar } from '../components/Navbar';
import { MovieRow } from '../components/MovieRow';
import { MovieDetailModal } from '../components/MovieDetailModal';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { searchMovies, getMovieById } from '../api/omdb';
import './Home.css';

const DEFAULT_QUERY = 'avengers';

export function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [submitQuery, setSubmitQuery] = useState(DEFAULT_QUERY);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const fetchMovies = useCallback(async (query) => {
    setLoading(true);
    setError(null);
    try {
      const data = await searchMovies(query);
      setMovies(data.Search || []);
    } catch (err) {
      setError(err.message || 'Failed to load movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies(submitQuery);
  }, [submitQuery, fetchMovies]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim() || DEFAULT_QUERY;
    setSubmitQuery(q);
  };

  const handleMovieClick = async (movie) => {
    setDetailLoading(true);
    setSelectedMovie(null);
    try {
      const full = await getMovieById(movie.imdbID);
      setSelectedMovie(full);
    } catch (err) {
      setError(err.message || 'Could not load movie details.');
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="home">
      <Navbar />
      <main className="home-main">
        <header className="home-hero">
          <h1 className="home-hero-title">Movies &amp; Shows</h1>
          <form onSubmit={handleSearchSubmit} className="home-search-form">
            <input
              type="search"
              placeholder="Search for movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="home-search-input"
              aria-label="Search movies"
            />
            <button type="submit" className="home-search-btn">Search</button>
          </form>
        </header>

        {loading && <LoadingSpinner />}
        {error && !loading && (
          <div className="home-error" role="alert">
            <p>{error}</p>
            <button type="button" className="home-retry" onClick={() => fetchMovies(submitQuery)}>
              Try again
            </button>
          </div>
        )}
        {!loading && !error && movies.length > 0 && (
          <MovieRow
            title={submitQuery === DEFAULT_QUERY ? 'Popular Picks' : `Results for "${submitQuery}"`}
            movies={movies}
            onMovieClick={handleMovieClick}
          />
        )}
        {!loading && !error && movies.length === 0 && (
          <p className="home-empty">No movies found. Try a different search.</p>
        )}

        {detailLoading && (
          <div className="home-modal-loading">
            <LoadingSpinner />
          </div>
        )}
        {selectedMovie && (
          <MovieDetailModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
        )}
      </main>
    </div>
  );
}
