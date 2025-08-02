export const getMovieGenreFromWeather = (weatherCondition, temperature) => {
  const condition = weatherCondition.toLowerCase();
  
  // Temperature-based modifiers
  const isHot = temperature > 25;
  const isCold = temperature < 10;
  
  // Weather condition to mood/genre mapping
  if (condition.includes('sunny') || condition.includes('clear')) {
    return isHot ? 'action' : 'comedy';
  }
  
  if (condition.includes('rain') || condition.includes('drizzle')) {
    return isCold ? 'drama' : 'romance';
  }
  
  if (condition.includes('cloud') || condition.includes('overcast')) {
    return 'thriller';
  }
  
  if (condition.includes('snow') || condition.includes('blizzard')) {
    return 'drama';
  }
  
  if (condition.includes('storm') || condition.includes('thunder')) {
    return 'action';
  }
  
  if (condition.includes('fog') || condition.includes('mist')) {
    return 'horror';
  }
  
  // Default fallback
  return 'comedy';
};

export const getMoodDescription = (weatherCondition, temperature, genre) => {
  const condition = weatherCondition.toLowerCase();
  
  const moodDescriptions = {
    sunny: {
      action: "Perfect sunny day for high-energy adventures!",
      comedy: "Brighten your day with some laughs!"
    },
    rainy: {
      drama: "Cozy up indoors with emotional stories",
      romance: "Perfect weather for romantic films"
    },
    cloudy: {
      thriller: "Gray skies call for suspenseful stories"
    },
    snowy: {
      drama: "Snowy weather pairs well with heartfelt dramas"
    },
    stormy: {
      action: "Stormy weather matches action-packed adventures"
    },
    foggy: {
      horror: "Mysterious fog creates the perfect horror atmosphere"
    }
  };
  
  // Find matching description
  for (const [weather, genres] of Object.entries(moodDescriptions)) {
    if (condition.includes(weather)) {
      return genres[genre] || `${weather.charAt(0).toUpperCase() + weather.slice(1)} weather calls for ${genre} movies!`;
    }
  }
  
  return `Current weather suggests ${genre} movies would be perfect!`;
};

export const getWeatherEmoji = (weatherCondition) => {
  const condition = weatherCondition.toLowerCase();
  
  if (condition.includes('sunny') || condition.includes('clear')) return '☀️';
  if (condition.includes('rain')) return '🌧️';
  if (condition.includes('cloud')) return '☁️';
  if (condition.includes('snow')) return '❄️';
  if (condition.includes('storm') || condition.includes('thunder')) return '⛈️';
  if (condition.includes('fog') || condition.includes('mist')) return '🌫️';
  if (condition.includes('wind')) return '💨';
  
  return '🌤️'; // Default
};