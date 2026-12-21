import type { Movie } from "@/types/movie";

import { MovieCard } from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
};

export function MovieList({ movies }: MovieListProps) {
  if (movies.length === 0) {
    return <p>Der blev ikke fundet nogen film.</p>;
  }

  return (
    <ul className="grid grid-cols-2 gap-s md:grid-cols-4 xl:grid-cols-6">
      {movies.map((movie) => (
        <li key={movie.movie_pk}>
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  );
}
