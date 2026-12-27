import "server-only";

import type { Review } from "@/types/review";

import { apiRequest } from "./client";

export async function getMovieReviews(movieId: string): Promise<Review[]> {
  const response = await apiRequest(
    `movies/${encodeURIComponent(movieId)}/reviews`,
  );

  return response.json();
}

export async function deleteReview(
  movieId: string,
  userId: string,
  accessToken: string,
): Promise<void> {
  await apiRequest(
    `movies/${encodeURIComponent(movieId)}/reviews/${encodeURIComponent(userId)}`,
    { method: "DELETE", accessToken },
  );
}
