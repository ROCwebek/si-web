import "server-only";

import type { Genre } from "@/types/genre";

import { apiRequest } from "./client";

export async function getGenres(): Promise<Genre[]> {
  const response = await apiRequest("genres");

  return response.json();
}
