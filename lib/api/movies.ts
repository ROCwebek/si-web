import "server-only";

import type { CreateMovieInput, Movie } from "@/types/movie";

import { apiFetch, apiRequest } from "./client";

export async function getMovies(): Promise<Movie[]> {
  const response = await apiRequest("movies");

  return response.json();
}

export async function getMovie(movieId: string): Promise<Movie | null> {
  const response = await apiFetch(`movies/${encodeURIComponent(movieId)}`);

  // Unknown id (404) and malformed id (400) both mean the movie does not exist.
  if (response.status === 404 || response.status === 400) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Movie request failed (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function createMovie(
  input: CreateMovieInput,
  accessToken: string,
): Promise<Movie> {
  const response = await apiRequest("movies", {
    method: "POST",
    accessToken,
    body: input,
  });

  return response.json();
}

export async function deleteMovie(
  movieId: string,
  accessToken: string,
): Promise<void> {
  await apiRequest(`movies/${encodeURIComponent(movieId)}`, {
    method: "DELETE",
    accessToken,
  });
}
