import { useState } from "react";
import StarRating from "./StarRating.jsx";

export default function MovieCard({ movie, onRemove, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(movie.review);

  function saveReview() {
    onUpdate(movie.id, { review: draft });
    setEditing(false);
  }

  return (
    <article className="movie-card">
      <div className="card-top">
        <h3>{movie.title}</h3>
        <button className="remove" onClick={() => onRemove(movie.id)}>Remove</button>
      </div>

      <StarRating value={movie.rating} onChange={(r) => onUpdate(movie.id, { rating: r })} />
      <p className="given">
        {movie.rating > 0 ? "⭐".repeat(movie.rating) : "Not rated"} ({movie.rating}/5)
      </p>

      {editing ? (
        <div className="edit">
          <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button className="primary" onClick={saveReview}>Save</button>
        </div>
      ) : (
        <div className="review">
          <p>{movie.review || "No review yet."}</p>
          <button className="link" onClick={() => setEditing(true)}>
            {movie.review ? "Edit review" : "Add review"}
          </button>
        </div>
      )}
    </article>
  );
}
