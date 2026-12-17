import "server-only";

import type { Review } from "@/types/review";

import { getApiUrl } from "./api-url";

export async function getMovieReviews(movieId: string): Promise<Review[]> {
  const response = await fetch(
    getApiUrl(`movies/${encodeURIComponent(movieId)}/reviews`),
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error(`Movie reviews request failed (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function deleteReview(
  movieId: string,
  userId: string,
  accessToken: string,
): Promise<void> {
  const response = await fetch(
    getApiUrl(
      `movies/${encodeURIComponent(movieId)}/reviews/${encodeURIComponent(userId)}`,
    ),
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Review deletion failed (HTTP ${response.status}).`);
  }
}
