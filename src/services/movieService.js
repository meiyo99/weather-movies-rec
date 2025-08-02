const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com';

export const searchMovies = async (searchTerm, page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&page=${page}&type=movie`
    );
    
    if (!response.ok) {
      throw new Error('Movie search failed');
    }
    
    const data = await response.json();
    
    if (data.Response === 'False') {
      return { movies: [], totalResults: 0 };
    }
    
    return {
      movies: data.Search || [],
      totalResults: parseInt(data.totalResults) || 0
    };
  } catch (error) {
    console.error('Error searching movies:', error);
    throw error;
  }
};

export const getMovieDetails = async (imdbId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/?apikey=${API_KEY}&i=${imdbId}&plot=full`
    );
    
    if (!response.ok) {
      throw new Error('Movie details not available');
    }
    
    const data = await response.json();
    
    if (data.Response === 'False') {
      throw new Error(data.Error || 'Movie not found');
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};

export const getMoviesByGenre = async (genre) => {
  const genreSearchTerms = {
    action: 'action adventure',
    comedy: 'comedy funny',
    drama: 'drama emotional',
    horror: 'horror scary',
    romance: 'romance love',
    thriller: 'thriller suspense',
    animation: 'animation cartoon',
    documentary: 'documentary'
  };
  
  const searchTerm = genreSearchTerms[genre.toLowerCase()] || genre;
  return await searchMovies(searchTerm);
};