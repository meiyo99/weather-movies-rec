import React from 'react';
import { getWeatherEmoji } from '../utils/weatherMoodMapping';

const WeatherDisplay = ({ weather, mood }) => {
  if (!weather) {
    return (
      <div className="weather-card loading">
        <p>Loading weather data...</p>
      </div>
    );
  }

  return (
    <div className="weather-card">
      <div className="weather-info">
        <div className="weather-header">
          <span className="weather-emoji">
            {getWeatherEmoji(weather.condition)}
          </span>
          <div className="location">
            <h3>{weather.location}</h3>
            <p>{weather.country}</p>
          </div>
        </div>
        
        <div className="weather-details">
          <div className="temperature">
            <span className="temp-value">{Math.round(weather.temperature)}°C</span>
            <p className="condition">{weather.condition}</p>
          </div>
          
          <div className="additional-info">
            <div className="info-item">
              <span>Humidity: {weather.humidity}%</span>
            </div>
            <div className="info-item">
              <span>Wind: {weather.windSpeed} km/h</span>
            </div>
          </div>
        </div>
      </div>
      
      {mood && (
        <div className="mood-suggestion">
          <p className="mood-text">{mood}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherDisplay;