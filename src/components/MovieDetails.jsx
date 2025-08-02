import React, { useState, useEffect } from 'react';
import { getMovieDetails } from '../services/movieService';

const MovieDetails = ({ movieId, onAddToFavorites }) => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const movieData = await getMovieDetails(movieId);
        setMovie(movieData);
      } catch (err) {
        setError('Failed to load movie details');
        console.error('Error fetching movie details:', err);
      } finally {
        setLoading(false);
      }
    };

    if (movieId) {
      fetchMovieDetails();
    }
  }, [movieId]);

  if (loading) {
    return (
      <div className="movie-details loading">
        <p>Loading movie details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="movie-details error">
        <p>{error}</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="movie-details error">
        <p>Movie not found</p>
      </div>
    );
  }

  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/300x450/cccccc/666666?text=No+Image';
  };

  return (
    <div className="movie-details">
      <div className="movie-details-content">
        <div className="movie-poster-large">
          <img 
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/cccccc/666666?text=No+Image'} 
            alt={movie.Title}
            onError={handleImageError}
          />
        </div>
        
        <div className="movie-info-detailed">
          <h2>{movie.Title}</h2>
          <div className="movie-meta">
            <span className="year">{movie.Year}</span>
            <span className="rating">{movie.Rated}</span>
            <span className="runtime">{movie.Runtime}</span>
          </div>
          
          <div className="movie-genre">
            <strong>Genre:</strong> {movie.Genre}
          </div>
          
          <div className="movie-director">
            <strong>Director:</strong> {movie.Director}
          </div>
          
          <div className="movie-cast">
            <strong>Cast:</strong> {movie.Actors}
          </div>
          
          <div className="movie-plot">
            <strong>Plot:</strong>
            <p>{movie.Plot}</p>
          </div>
          
          <div className="movie-ratings">
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="ratings-list">
                <strong>Ratings:</strong>
                {movie.Ratings.map((rating, index) => (
                  <div key={index} className="rating-item">
                    <span className="rating-source">{rating.Source}:</span>
                    <span className="rating-value">{rating.Value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {onAddToFavorites && (
            <button 
              className="add-to-favorites-btn"
              onClick={() => onAddToFavorites(movie)}
            >
              Add to Favorites
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;