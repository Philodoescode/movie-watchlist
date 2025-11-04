import { useState } from 'react';
import './MovieForm.css';

function MovieForm({ onAddMovie }) {
  const [title, setTitle] = useState('');
  const [rating, setRating] = useState('');
  const [review, setReview] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onAddMovie({ title, rating: Number(rating), review });
    setTitle('');
    setRating('');
    setReview('');
  };

  return (
    <form onSubmit={handleSubmit} className="movie-form">
      <input
        type="text"
        placeholder="Movie Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <select value={rating} onChange={(e) => setRating(e.target.value)} required>
        <option value="" disabled>Select Rating</option>
        <option value="1">1 Star</option>
        <option value="2">2 Stars</option>
        <option value="3">3 Stars</option>
        <option value="4">4 Stars</option>
        <option value="5">5 Stars</option>
      </select>
      <textarea
        placeholder="Comment review"
        value={review}
        onChange={(e) => setReview(e.target.value)}
      ></textarea>
      <button type="submit">Add Movie</button>
    </form>
  );
}

export default MovieForm;