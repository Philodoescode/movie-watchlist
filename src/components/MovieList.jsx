import './MovieList.css';

const renderStars = (rating) => {
  return '*'.repeat(rating);
};

function MovieList({ movies, onRemoveMovie }) {
  if (movies.length === 0) {
    return <p className="empty-message">Add a movie above to start my boi</p>;
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <div key={movie.id} className="movie-item">
          <div className="movie-details">
            <h3>{movie.title}</h3>
            <p className="movie-rating">Rating: {renderStars(movie.rating)}</p>
            {movie.review && <p className="movie-review">"{movie.review}"</p>}
          </div>
          <button onClick={() => onRemoveMovie(movie.id)} className="remove-button">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default MovieList;