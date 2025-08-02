import React from 'react';

const MovieCard = ({ movie, onClick }) => {
  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/300x450/cccccc/666666?text=No+Image';
  };

  return (
    <div className="movie-card" onClick={() => onClick(movie)}>
      <div className="movie-poster">
        <img 
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/cccccc/666666?text=No+Image'} 
          alt={movie.Title}
          onError={handleImageError}
        />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
        <p className="movie-type">{movie.Type}</p>
      </div>
    </div>
  );
};

export default MovieCard;