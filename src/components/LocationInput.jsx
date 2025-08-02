import React, { useState } from 'react';

const LocationInput = ({ onLocationSubmit, onUseCurrentLocation, loading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onLocationSubmit(city.trim());
    }
  };

  return (
    <div className="location-input">
      <h3>Get Weather for Your Location</h3>
      
      <form onSubmit={handleSubmit} className="location-form">
        <input
          type="text"
          placeholder="Enter city name (e.g., Toronto, London)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="city-input"
          disabled={loading}
        />
        <button type="submit" disabled={loading || !city.trim()}>
          Get Weather
        </button>
      </form>
      
      <div className="location-divider">
        <span>OR</span>
      </div>
      
      <button 
        className="current-location-btn"
        onClick={onUseCurrentLocation}
        disabled={loading}
      >
        📍 Use My Current Location
      </button>
      
      {loading && (
        <p className="loading-text">Getting your location...</p>
      )}
    </div>
  );
};

export default LocationInput;