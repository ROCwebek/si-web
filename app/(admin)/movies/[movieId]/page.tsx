import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { deleteMovieAction } from "@/app/actions/movies";
import { deleteReviewAction } from "@/app/actions/reviews";
import { MovieDetails } from "@/components/movies/MovieDetails";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { Button } from "@/components/ui/Button";
import { ConfirmDelete } from "@/components/ui/ConfirmDelete";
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
    <main className="p-s max-w-[1440px] w-full m-auto">
      <Button href="/movies" variant="neutral" size="sm" className="mb-s">
        Tilbage til film
      </Button>
      <MovieDetails
        movie={movie}
        actions={
          <ConfirmDelete
            action={deleteMovieAction}
            fields={{ movie_id: movie.movie_pk }}
            label="Slet film"
          >
            Er du sikker på, at du vil slette «{movie.title}»? Det kan ikke
            fortrydes.
          </ConfirmDelete>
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
                    <ConfirmDelete
                      action={deleteReviewAction}
                      fields={{
                        movie_id: movie.movie_pk,
                        user_id: review.user_pk,
                      }}
                      label="Slet anmeldelse"
                      ariaLabel={`Slet anmeldelse fra ${review.user_name}`}
                      size="sm"
                    >
                      Er du sikker på, at du vil slette anmeldelsen fra «
                      {review.user_name}»? Det kan ikke fortrydes.
                    </ConfirmDelete>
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
