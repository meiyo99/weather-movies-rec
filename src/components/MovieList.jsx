import React, { useState, useEffect } from 'react';
import MovieCard from './MovieCard';
import { getMoviesByGenre, searchMovies } from '../services/movieService';

const MovieList = ({ genre, weather, onMovieSelect }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (genre) {
      fetchMoviesByGenre(genre);
    }
  }, [genre]);

  const fetchMoviesByGenre = async (movieGenre) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await getMoviesByGenre(movieGenre);
      setMovies(result.movies.slice(0, 8)); // Limit to 8 movies
    } catch (err) {
      setError('Failed to fetch movies');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const result = await searchMovies(searchTerm);
      setMovies(result.movies.slice(0, 10));
    } catch (err) {
      setError('Failed to search movies');
      console.error('Error searching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="movie-section">
      <div className="movie-header">
        <h2>
          {genre ? `Recommended ${genre.charAt(0).toUpperCase() + genre.slice(1)} Movies` : 'Movie Recommendations'}
        </h2>
        
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search for movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>
      </div>

      {loading && (
        <div className="loading">
          <p>Loading movies...</p>
        </div>
      )}

      {error && (
        <div className="error">
          <p>{error}</p>
          {genre && (
            <button onClick={() => fetchMoviesByGenre(genre)}>
              Try Again
            </button>
          )}
        </div>
      )}

      {!loading && !error && movies.length === 0 && (
        <div className="no-movies">
          <p>No movies found. Try a different search term.</p>
        </div>
      )}

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onClick={onMovieSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieList;