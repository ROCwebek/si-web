"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { deleteMovie } from "@/lib/api/movies";
import { requireAdmin } from "@/lib/require-admin";
import type { MovieDeleteState } from "@/types/movie";

const deleteFailedState: MovieDeleteState = {
  error: "Kunne ikke slette filmen. Prøv igen senere.",
};

export async function deleteMovieAction(
  _previousState: MovieDeleteState,
  formData: FormData,
): Promise<MovieDeleteState> {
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
