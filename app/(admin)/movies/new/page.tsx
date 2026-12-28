import type { Metadata } from "next";

import { createMovieAction } from "@/app/actions/movies";
import { MovieForm } from "@/components/movies/MovieForm";
import { getGenres } from "@/lib/api/genres";
import { requireAdmin } from "@/lib/require-admin";

export const metadata: Metadata = {
  title: "Opret film",
};

export default async function NewMoviePage() {
  await requireAdmin();
  const genres = await getGenres();

  return (
    <main className="mx-auto w-full max-w-[600px] p-s">
      <h1 className="mb-s text-3xl font-semibold">Opret film</h1>
      <MovieForm action={createMovieAction} genres={genres} />
    </main>
  );
}
