import MovieCard from "./MovieCard.jsx";

export default function MovieList({ movies, onRemove, onUpdate }) {
  if (movies.length === 0) {
    return <p className="empty">Your watch list is empty. Add a movie above!</p>;
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onRemove={onRemove} onUpdate={onUpdate} />
      ))}
    </div>
  );
}
