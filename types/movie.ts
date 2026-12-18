import type { Genre } from "@/types/genre";

export type Movie = {
  movie_pk: string;
  title: string;
  release_year: number;
  description: string | null;
  runtime_minutes: number | null;
  poster_url: string | null;
  genres: Genre[];
};

export type CreateMovieInput = {
  title: string;
  release_year: number;
  description?: string | null;
  runtime_minutes?: number | null;
  poster_url?: string | null;
  genre_ids?: string[];
};

export type UpdateMovieInput = Partial<Omit<CreateMovieInput, "genre_ids">>;

export type MovieFormState = {
  error: string;
  values: {
    title: string;
    release_year: string;
    description: string;
    runtime_minutes: string;
    poster_url: string;
    genre_ids: string[];
  };
};

export type MovieDeleteState = {
  error: string;
};
