import axios from 'axios';

const API_KEY = 'c7cd344a';
const BASE_URL = 'https://www.omdbapi.com';

export async function searchMovies(query, page = 1) {
  const { data } = await axios.get(BASE_URL, {
    params: {
      apikey: API_KEY,
      s: query || 'avengers',
      page,
    },
  });
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Failed to fetch movies');
  }
  return data;
}

export async function getMovieById(imdbID) {
  const { data } = await axios.get(BASE_URL, {
    params: {
      apikey: API_KEY,
      i: imdbID,
    },
  });
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Movie not found');
  }
  return data;
}
