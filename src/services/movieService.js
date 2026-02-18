import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;

// Validate API configuration
if (!API_KEY) {
  console.error('VITE_TMDB_API_KEY is not set. Please add it to .env file');
}

if (!BASE_URL) {
  console.error('VITE_TMDB_BASE_URL is not set. Please add it to .env file');
}

const tmdbAPI = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
  timeout: 10000, // 10 second timeout
});

// Add response interceptor for error logging
tmdbAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('TMDB API Error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      message: error.message,
      url: error.config?.url,
    });
    return Promise.reject(error);
  }
);

export const movieService = {
  // Fetch trending movies
  getTrending: async () => {
    try {
      const response = await tmdbAPI.get('/trending/movie/week');
      return response.data.results;
    } catch (error) {
      console.error('Error fetching trending movies:', error);
      throw error;
    }
  },

  // Fetch top rated movies
  getTopRated: async () => {
    try {
      const response = await tmdbAPI.get('/movie/top_rated');
      return response.data.results;
    } catch (error) {
      console.error('Error fetching top rated movies:', error);
      throw error;
    }
  },

  // Fetch movies by genre
  getByGenre: async (genreId) => {
    try {
      const response = await tmdbAPI.get('/discover/movie', {
        params: {
          with_genres: genreId,
          sort_by: 'popularity.desc',
        },
      });
      return response.data.results;
    } catch (error) {
      console.error(`Error fetching movies for genre ${genreId}:`, error);
      throw error;
    }
  },

  // Fetch action movies (Genre ID: 28)
  getAction: async () => {
    return movieService.getByGenre(28);
  },

  // Fetch comedy movies (Genre ID: 35)
  getComedy: async () => {
    return movieService.getByGenre(35);
  },

  // Fetch horror movies (Genre ID: 27)
  getHorror: async () => {
    return movieService.getByGenre(27);
  },

  // Fetch romance movies (Genre ID: 10749)
  getRomance: async () => {
    return movieService.getByGenre(10749);
  },

  // Fetch documentaries (Genre ID: 99)
  getDocumentaries: async () => {
    return movieService.getByGenre(99);
  },

  // Fetch movie details
  getMovieDetails: async (movieId) => {
    try {
      const response = await tmdbAPI.get(`/movie/${movieId}`, {
        params: {
          append_to_response: 'videos,credits',
        },
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching movie details for ID ${movieId}:`, error);
      throw error;
    }
  },

  // Search movies
  searchMovies: async (query) => {
    try {
      const response = await tmdbAPI.get('/search/movie', {
        params: {
          query,
          page: 1,
        },
      });
      return response.data.results;
    } catch (error) {
      console.error('Error searching movies:', error);
      throw error;
    }
  },
};

export default movieService;
