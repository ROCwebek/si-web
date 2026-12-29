import type { Metadata } from "next";

import { MovieSearch } from "@/components/movies/MovieSearch";
import { Button } from "@/components/ui/Button";
import { getMovies } from "@/lib/api/movies";
import { requireAdmin } from "@/lib/require-admin";

export const metadata: Metadata = {
  title: "Film",
};

export default async function MoviesPage() {
  await requireAdmin();
  const movies = await getMovies();

  return (
    <main className="p-s max-w-[1440px] m-auto">
      <h1 className="mb-s text-3xl font-semibold">Film</h1>
      <Button href="/movies/new" className="mb-s">
        Opret film
      </Button>
      <MovieSearch movies={movies} />
    </main>
  );
}
