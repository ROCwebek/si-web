import "server-only";

import type { CreateMovieInput, Movie, UpdateMovieInput } from "@/types/movie";

import { getApiUrl } from "./api-url";

export async function getMovies(search?: string): Promise<Movie[]> {
  const url = new URL(getApiUrl("movies"));

  if (search) {
    url.searchParams.set("search", search);
  }

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Movies request failed (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function getMovie(movieId: string): Promise<Movie | null> {
  const response = await fetch(getApiUrl(`movies/${encodeURIComponent(movieId)}`), {
    cache: "no-store",
  });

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
  const response = await fetch(getApiUrl("movies"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(input),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Movie creation failed (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function updateMovie(
  movieId: string,
  input: UpdateMovieInput,
  accessToken: string,
): Promise<Movie> {
  const response = await fetch(getApiUrl(`movies/${encodeURIComponent(movieId)}`), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(input),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Movie update failed (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function deleteMovie(
  movieId: string,
  accessToken: string,
): Promise<void> {
  const response = await fetch(getApiUrl(`movies/${encodeURIComponent(movieId)}`), {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Movie deletion failed (HTTP ${response.status}).`);
  }
}
