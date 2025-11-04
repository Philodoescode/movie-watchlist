import { useState } from 'react';
import MovieForm from './components/MovieForm';
import MovieList from './components/MovieList';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);

  const addMovie = (movie) => {
    const newMovie = { ...movie, id: Date.now() };
    setMovies([...movies, newMovie]);
  };

  const removeMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  return (
    <div className="app-container">
      <h1>Philo's universal movie watchlist</h1>
      <MovieForm onAddMovie={addMovie} />
      <MovieList movies={movies} onRemoveMovie={removeMovie} />
    </div>
  );
}

export default App;