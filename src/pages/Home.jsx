import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getSearchSuggestions, getPopularMoviesPage,getMovieTrailer} from "../services/api";
import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [suggestions, setSuggestions] = useState([]);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerKey, setTrailerKey] = useState(null);

  // Load movies
  useEffect(() => {
    const loadMoviesPage = async () => {
      try {
        const newMovies = await getPopularMoviesPage(page);

        setMovies(prev =>
          page === 1 ? newMovies : [...prev, ...newMovies]
        );
      } catch (err) {
        console.log(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    };

    loadMoviesPage();
  }, [page]);

  // Search handler
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
  };

  // Live Search Suggestions
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchQuery.trim() === "") {
        setSuggestions([]);
        return;
      }

      const results = await getSearchSuggestions(searchQuery);
      setSuggestions(results);
    };

    const delay = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(delay);
  }, [searchQuery]);

  // Infinite Scroll Observer
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setLoadingMore(true);
          setPage(prev => prev + 1);
        }
      },
      { threshold: 1 }
    );

    const lastMovieCard = document.querySelector(".movie-card:last-child");
    if (lastMovieCard) observer.observe(lastMovieCard);

    return () => observer.disconnect();
  }, [movies, loading]);

  // Trailer Logic
  const openTrailer = async (movieId) => {
    const key = await getMovieTrailer(movieId);
    setTrailerKey(key);
    setShowTrailer(true);
  };

  const closeTrailer = () => {
    setShowTrailer(false);
    setTrailerKey(null);
  };

  return (
    <div className="home">
      
      {/* SEARCH FORM */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {/* SEARCH SUGGESTIONS */}
      {suggestions.length > 0 && (
        <div className="suggestions-box">
          {suggestions.map((movie) => (
            <div 
              className="suggestion-item"
              key={movie.id}
              onClick={() => setSearchQuery(movie.title)}
            >
              {movie.title}
            </div>
          ))}
        </div>
      )}

      {/* ERRORS */}
      {error && <div className="error-message">{error}</div>}

      {/* MOVIES GRID */}
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard 
              movie={movie} 
              key={movie.id}
              onPlayClick={openTrailer}
            />
          ))}
        </div>
      )}

      {/* Loading More Indicator */}
      {loadingMore && <div className="loading-more">Loading more...</div>}

      {/* TRAILER MODAL */}
      {showTrailer && (
        <div className="trailer-modal">
          <div className="trailer-content">
            <button className="close-btn" onClick={closeTrailer}>✖</button>

            {trailerKey ? (
              <iframe
                src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              ></iframe>
            ) : (
              <p>No trailer available</p>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default Home;
