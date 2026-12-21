import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { deleteMovieAction } from "@/app/actions/movies";
import { deleteReviewAction } from "@/app/actions/reviews";
import { MovieDelete } from "@/components/movies/MovieDelete";
import { MovieDetails } from "@/components/movies/MovieDetails";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { ReviewDelete } from "@/components/reviews/ReviewDelete";
import { Button } from "@/components/ui/Button";
import { getMovie } from "@/lib/api/movies";
import { getMovieReviews } from "@/lib/api/reviews";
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

  const reviews = await getMovieReviews(movie.movie_pk);

  return (
    <main className="p-s">
      <Button href="/movies" variant="neutral" size="sm" className="mb-s">
        Tilbage til film
      </Button>
      <MovieDetails
        movie={movie}
        actions={
          <MovieDelete
            action={deleteMovieAction}
            movieId={movie.movie_pk}
            movieTitle={movie.title}
          />
        }
      />

      <section className="mt-m">
        <h2 className="mb-s text-2xl font-semibold">Anmeldelser</h2>

        {reviews.length === 0 ? (
          <p>Der er endnu ingen anmeldelser af denne film.</p>
        ) : (
          <ul className="flex flex-col gap-s">
            {reviews.map((review) => (
              <li key={review.user_pk}>
                <ReviewCard
                  review={review}
                  actions={
                    <ReviewDelete
                      action={deleteReviewAction}
                      movieId={movie.movie_pk}
                      userId={review.user_pk}
                      userName={review.user_name}
                    />
                  }
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
