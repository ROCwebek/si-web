"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createMovie, deleteMovie } from "@/lib/api/movies";
import { requireAdmin } from "@/lib/require-admin";
import type { DeleteState } from "@/types/delete";
import type { MovieFormState } from "@/types/movie";

const deleteFailedState: DeleteState = {
  error: "Kunne ikke slette filmen. Prøv igen senere.",
};

function getText(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

export async function createMovieAction(
  _previousState: MovieFormState,
  formData: FormData,
): Promise<MovieFormState> {
  const accessToken = await requireAdmin();
  const values = {
    title: getText(formData, "title"),
    release_year: getText(formData, "release_year"),
    description: getText(formData, "description"),
    runtime_minutes: getText(formData, "runtime_minutes"),
    poster_url: getText(formData, "poster_url"),
    genre_ids: formData.getAll("genre_ids").map(String),
  };
  const releaseYear = Number(values.release_year);
  const runtime = values.runtime_minutes ? Number(values.runtime_minutes) : null;

  if (!values.title || values.title.length > 179) {
    return { error: "Indtast en titel på højst 179 tegn.", values };
  }

  if (!Number.isInteger(releaseYear) || releaseYear < 1 || releaseYear > 9999) {
    return { error: "Indtast et gyldigt udgivelsesår mellem 1 og 9999.", values };
  }

  if (runtime !== null && (!Number.isInteger(runtime) || runtime < 1)) {
    return { error: "Spilletiden skal være et positivt heltal.", values };
  }

  if (values.poster_url && !values.poster_url.startsWith("https://image.tmdb.org/t/p/")) {
    return { error: "Brug en plakat-URL fra https://image.tmdb.org/t/p/.", values };
  }

  const movie = await createMovie(
    {
      title: values.title,
      release_year: releaseYear,
      description: values.description || null,
      runtime_minutes: runtime,
      poster_url: values.poster_url || null,
      genre_ids: values.genre_ids,
    },
    accessToken,
  ).catch(() => null);

  if (!movie) {
    return { error: "Kunne ikke oprette filmen. Prøv igen senere.", values };
  }

  revalidatePath("/movies");
  redirect(`/movies/${movie.movie_pk}`);
}

export async function deleteMovieAction(
  _previousState: DeleteState,
  formData: FormData,
): Promise<DeleteState> {
  const accessToken = await requireAdmin();
  const movieId = String(formData.get("movie_id") ?? "").trim();

  if (!movieId) {
    return deleteFailedState;
  }

  try {
    await deleteMovie(movieId, accessToken);
  } catch {
    return deleteFailedState;
  }

  revalidatePath("/movies");
  redirect("/movies");
}
