"use server";

import { revalidatePath } from "next/cache";

import { deleteReview } from "@/lib/api/reviews";
import { requireAdmin } from "@/lib/require-admin";
import type { ReviewDeleteState } from "@/types/review";

const deleteFailedState: ReviewDeleteState = {
  error: "Kunne ikke slette anmeldelsen. Prøv igen senere.",
};

export async function deleteReviewAction(
  _previousState: ReviewDeleteState,
  formData: FormData,
): Promise<ReviewDeleteState> {
  const accessToken = await requireAdmin();
  const movieId = String(formData.get("movie_id") ?? "").trim();
  const userId = String(formData.get("user_id") ?? "").trim();

  if (!movieId || !userId) {
    return deleteFailedState;
  }

  try {
    await deleteReview(movieId, userId, accessToken);
  } catch {
    return deleteFailedState;
  }

  revalidatePath(`/movies/${movieId}`);

  return { error: "" };
}
