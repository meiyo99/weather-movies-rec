# Weather-Based Movie Recommendations

An entertainment platform that suggests movies based on current weather conditions. The application correlates weather patterns with entertainment preferences to solve the common problem of "what should I watch today?".

## Project Overview

This application combines real-time weather data with movie recommendations to create a unique entertainment discovery experience. Based on your current weather conditions, the app suggests movies that match the mood of the weather.

## APIs Used

### 1. WeatherAPI
- **Purpose**: Real-time weather data and current conditions
- **Data**: Temperature, weather conditions, location-based weather
- **Website**: https://www.weatherapi.com/

### 2. OMDb API (Open Movie Database)
- **Purpose**: Comprehensive movie database with ratings and metadata
- **Data**: Movie titles, plots, IMDb ratings, genres, posters, cast information
- **Website**: https://www.omdbapi.com/

## Core Functionalities

- ✅ Automatic weather detection based on user location
- ✅ Weather-to-mood analysis (sunny = upbeat content, rainy = cozy content, etc.)
- ✅ Smart movie recommendations filtered by weather-influenced mood categories
- ✅ Movie search functionality with detailed information display
- ✅ Save favorite recommendations for future reference
- ✅ Responsive design for desktop and mobile devices

## Weather-to-Genre Mapping

- **Sunny/Clear**: Action (hot weather) or Comedy (mild weather)
- **Rainy/Drizzle**: Drama (cold weather) or Romance (mild weather)
- **Cloudy/Overcast**: Thriller
- **Snow/Blizzard**: Drama
- **Storm/Thunder**: Action
- **Fog/Mist**: Horror

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- API keys for WeatherAPI and OMDb API

### Step 1: Clone/Download the Project
```bash
# If using git
git clone <repository-url>
cd weather-movie-rec

# Or extract the provided zip file
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Environment Configuration
Create a `.env.local` file in the root directory with your API keys:

```env
VITE_WEATHER_API_KEY=your_weather_api_key_here
VITE_OMDB_API_KEY=your_omdb_api_key_here
```

#### Getting API Keys:

**WeatherAPI Key:**
1. Visit https://www.weatherapi.com/
2. Sign up for a free account
3. Go to your dashboard and copy the API key
4. Free tier includes 1 million calls per month

**OMDb API Key:**
1. Visit https://www.omdbapi.com/apikey.aspx
2. Sign up for a free account
3. Check your email for the API key
4. Free tier includes 1,000 requests per day

### Step 4: Run the Application
```bash
# Development mode
npm run dev

# The application will be available at http://localhost:5173
```

### Step 5: Build for Production (Optional)
```bash
npm run build
npm run preview
```

## Technologies Used

- **React 19.1.0** - Frontend framework
- **Vite 7.0.4** - Build tool and development server
- **Vanilla CSS** - Styling with responsive design
- **JavaScript ES6+** - Modern JavaScript features
- **LocalStorage** - Client-side data persistence

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx
│   ├── WeatherDisplay.jsx
│   ├── LocationInput.jsx
│   ├── MovieList.jsx
│   ├── MovieCard.jsx
│   ├── MovieDetails.jsx
│   └── Modal.jsx
├── services/           # API integration
│   ├── weatherService.js
│   └── movieService.js
├── utils/             # Utility functions
│   └── weatherMoodMapping.js
├── App.jsx           # Main application component
├── App.css          # Application styles
├── main.jsx         # Application entry point
└── index.css        # Global styles
```