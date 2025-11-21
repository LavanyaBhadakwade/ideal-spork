const API_KEY = "7d2156ed375be94376618aa519898175";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};

export const getSearchSuggestions = async (query) => {
  if (!query) return [];

  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=1`
  );

  const data = await response.json();

  // Return only first 5 results
  return data.results.slice(0, 5);
};

export const getPopularMoviesPage = async (page = 1) => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
  );
  const data = await response.json();
  return data.results;
};

export const getMovieTrailer = async (movieId) => {
  const response = await fetch(
    `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`
  );

  const data = await response.json();

  // Find YouTube trailer
  const trailer = data.results.find(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  );

  return trailer ? trailer.key : null;
};

