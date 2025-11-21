import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";
import { getMovieTrailer } from "../services/api";
import { useState } from "react";

function Favorites() {
  const { favorites } = useMovieContext();
  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerKey, setTrailerKey] = useState(null);

  const openTrailer = async (movieId) => {
    const key = await getMovieTrailer(movieId);
    setTrailerKey(key);
    setShowTrailer(true);
  };

  const closeTrailer = () => {
    setTrailerKey(null);
    setShowTrailer(false);
  };

  if (favorites.length > 0) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>

        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard 
              movie={movie} 
              key={movie.id} 
              onPlayClick={openTrailer}
            />
          ))}
        </div>

        {/* Trailer Modal */}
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

  return (
    <div className="favorites-empty">
      <h2>No Favorite Movies Yet</h2>
      <p>Start adding movies to your favorites and they will appear here!</p>
    </div>
  );
}

export default Favorites;
