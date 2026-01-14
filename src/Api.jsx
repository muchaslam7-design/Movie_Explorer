import axios from "axios";

// Movie API (Read-only)
const MOVIE_API_KEY = "806c773debc316338901e9542243eb46";
const MOVIE_BASE_URL = "https://api.themoviedb.org/3";

// Fake backend (CRUD)
const FAVORITES_URL = "http://localhost:5000";


const movieApi = axios.create({ baseURL: MOVIE_BASE_URL });
const favApi = axios.create({ baseURL: FAVORITES_URL });

// Movie APIs
export const getTrendingMovies = () =>
  movieApi.get(`/trending/movie/week?api_key=${MOVIE_API_KEY}`);
export const searchMovies = (query) =>
  movieApi.get(`/search/movie?api_key=${MOVIE_API_KEY}&query=${query}`);
export const getMovieDetails = (id) =>
  movieApi.get(`/movie/${id}?api_key=${MOVIE_API_KEY}`);

// CRUD APIs
export const getFavorites = () => favApi.get("/favorites");

export const addFavorite = (movie) =>
  favApi.post("/favorites", movie);

export const updateFavorite = (id, updatedMovie) =>
  favApi.put(`/favorites/${id}`, updatedMovie);

export const deleteFavorite = (id) =>
  favApi.delete(`/favorites/${id}`);
