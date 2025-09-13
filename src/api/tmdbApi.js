import axios from 'axios';
import config from '../config';

const API_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${config.tmdbApiKey}`,
  },
});

export const getPopularMovies = (page = 1) => {
  return apiClient.get('/movie/popular', { params: { page } });
};

export const getTopRatedMovies = (page = 1) => {
  return apiClient.get('/movie/top_rated', { params: { page } });
};

export const getUpcomingMovies = (page = 1) => {
  return apiClient.get('/movie/upcoming', { params: { page } });
};

export const searchMovies = (query, page = 1) => {
  return apiClient.get('/search/movie', { params: { query, page } });
};

export const getMovieDetails = (movieId) => {
  return apiClient.get(`/movie/${movieId}`, {
    params: {
      append_to_response: 'videos,credits',
    },
  });
};

export const getImageUrl = (path, size = 'w500') => {
  if (!path) {
    return null;
  }
  return `${IMAGE_BASE_URL}${size}${path}`;
};