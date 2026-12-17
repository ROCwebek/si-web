import "server-only";

import type { Genre } from "@/types/genre";

import { getApiUrl } from "./api-url";

export async function getGenres(): Promise<Genre[]> {
  const response = await fetch(getApiUrl("genres"), {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Genres request failed (HTTP ${response.status}).`);
  }

  return response.json();
}
