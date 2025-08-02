import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import WeatherDisplay from './components/WeatherDisplay';
import LocationInput from './components/LocationInput';
import MovieList from './components/MovieList';
import Modal from './components/Modal';
import MovieDetails from './components/MovieDetails';
import { getCurrentWeather, getWeatherByCity } from './services/weatherService';
import { getMovieGenreFromWeather, getMoodDescription } from './utils/weatherMoodMapping';
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recommendedGenre, setRecommendedGenre] = useState('');
  const [moodDescription, setMoodDescription] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('movieFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const handleLocationSubmit = async (city) => {
    setLoading(true);
    setError(null);

    try {
      const weatherData = await getWeatherByCity(city);
      setWeather(weatherData);
      
      const genre = getMovieGenreFromWeather(weatherData.condition, weatherData.temperature);
      const mood = getMoodDescription(weatherData.condition, weatherData.temperature, genre);
      
      setRecommendedGenre(genre);
      setMoodDescription(mood);
    } catch (err) {
      setError('Failed to get weather data. Please check the city name and try again.');
      console.error('Error getting weather:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const weatherData = await getCurrentWeather(latitude, longitude);
          setWeather(weatherData);
          
          const genre = getMovieGenreFromWeather(weatherData.condition, weatherData.temperature);
          const mood = getMoodDescription(weatherData.condition, weatherData.temperature, genre);
          
          setRecommendedGenre(genre);
          setMoodDescription(mood);
        } catch (err) {
          setError('Failed to get weather data for your location.');
          console.error('Error getting weather:', err);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError('Unable to get your location. Please enter a city name instead.');
        console.error('Geolocation error:', err);
        setLoading(false);
      },
      {
        timeout: 10000,
        enableHighAccuracy: true
      }
    );
  };

  const handleMovieSelect = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  const addToFavorites = (movie) => {
    const newFavorites = [...favorites];
    const existingIndex = newFavorites.findIndex(fav => fav.imdbID === movie.imdbID);
    
    if (existingIndex === -1) {
      newFavorites.push(movie);
      setFavorites(newFavorites);
      localStorage.setItem('movieFavorites', JSON.stringify(newFavorites));
      alert('Movie added to favorites!');
    } else {
      alert('Movie is already in favorites!');
    }
  };

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="container">
          {!weather && !loading && (
            <LocationInput 
              onLocationSubmit={handleLocationSubmit}
              onUseCurrentLocation={handleUseCurrentLocation}
              loading={loading}
            />
          )}

          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={() => setError(null)}>Try Again</button>
            </div>
          )}

          {weather && (
            <>
              <WeatherDisplay 
                weather={weather} 
                mood={moodDescription}
              />
              
              <MovieList 
                genre={recommendedGenre}
                weather={weather}
                onMovieSelect={handleMovieSelect}
              />
            </>
          )}

          {favorites.length > 0 && (
            <div className="favorites-section">
              <h3>Your Favorite Movies ({favorites.length})</h3>
              <div className="favorites-list">
                {favorites.slice(0, 5).map(movie => (
                  <div key={movie.imdbID} className="favorite-item" onClick={() => handleMovieSelect(movie)}>
                    <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/50x75/cccccc/666666?text=No+Image'} alt={movie.Title} />
                    <span>{movie.Title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        {selectedMovie && (
          <MovieDetails 
            movieId={selectedMovie.imdbID} 
            onAddToFavorites={addToFavorites}
          />
        )}
      </Modal>
    </div>
  );
}

export default App;