import { useState } from "react";
import MovieForm from "./components/MovieForm.jsx";
import MovieList from "./components/MovieList.jsx";

const initialMovies = [
  { id: 1, title: "Inception", rating: 5, review: "Mind-bending story with an amazing soundtrack." },
  { id: 2, title: "The Martian", rating: 4, review: "Funny and smart survival movie." },
];

export default function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [nextId, setNextId] = useState(3);

  function addMovie(movie) {
    setMovies([...movies, { ...movie, id: nextId }]);
    setNextId(nextId + 1);
  }

  function removeMovie(id) {
    setMovies(movies.filter((m) => m.id !== id));
  }

  function updateMovie(id, changes) {
    setMovies(movies.map((m) => (m.id === id ? { ...m, ...changes } : m)));
  }

  const totalStars = movies.reduce((sum, m) => sum + m.rating, 0);

  return (
    <div className="container">
      <header className="header">
        <h1>🎬 Movies Watch List</h1>
        <p>
          {movies.length} movies · {totalStars} ⭐ given in total
        </p>
      </header>
      <MovieForm onAdd={addMovie} />
      <MovieList movies={movies} onRemove={removeMovie} onUpdate={updateMovie} />
    </div>
  );
}
