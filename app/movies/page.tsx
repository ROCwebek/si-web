import type { Metadata } from "next";

import { MovieSearch } from "@/components/movies/MovieSearch";
import { getMovies } from "@/lib/api/movies";

export const metadata: Metadata = {
  title: "Film",
};

export default async function MoviesPage() {
  const movies = await getMovies();

  return (
    <main className="p-s">
      <h1 className="mb-s text-3xl font-semibold">Film</h1>
      <MovieSearch movies={movies} />
    </main>
  );
}
