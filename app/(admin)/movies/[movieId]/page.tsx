import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MovieDetails } from "@/components/movies/MovieDetails";
import { getMovie } from "@/lib/api/movies";
import { requireAdmin } from "@/lib/require-admin";

export async function generateMetadata({
  params,
}: PageProps<"/movies/[movieId]">): Promise<Metadata> {
  await requireAdmin();
  const { movieId } = await params;
  const movie = await getMovie(movieId);

  if (!movie) {
    notFound();
  }

  return {
    title: movie.title,
    description: movie.description ?? undefined,
  };
}

export default async function MoviePage({
  params,
}: PageProps<"/movies/[movieId]">) {
  await requireAdmin();
  const { movieId } = await params;
  const movie = await getMovie(movieId);

  if (!movie) {
    notFound();
  }

  return (
    <main className="p-s">
      <MovieDetails movie={movie} />
    </main>
  );
}
