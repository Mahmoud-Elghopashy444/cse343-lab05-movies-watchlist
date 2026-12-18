import { useState } from "react";
import StarRating from "./StarRating.jsx";

export default function MovieForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), rating, review: review.trim() });
    setTitle("");
    setRating(0);
    setReview("");
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>Add a movie</h2>
      <input
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <StarRating value={rating} onChange={setRating} />
      <textarea
        placeholder="Write a short review..."
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />
      <button type="submit" className="primary">Add Movie</button>
    </form>
  );
}
