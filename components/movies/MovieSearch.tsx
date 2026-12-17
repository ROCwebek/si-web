"use client";

import { useState } from "react";

import { InputField } from "@/components/ui/InputField";
import type { Movie } from "@/types/movie";

import { MovieList } from "./MovieList";

type MovieSearchProps = {
  movies: Movie[];
};

export function MovieSearch({ movies }: MovieSearchProps) {
  const [searchInput, setSearchInput] = useState("");
  const query = searchInput.trim().toLowerCase();
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(query)
  );

  return (
    <>
      <InputField
        id="movie-search"
        type="search"
        label="Søg efter film"
        placeholder="Skriv en filmtitel"
        className="mb-s"
        value={searchInput}
        onChange={(event) => setSearchInput(event.target.value)}
      />
      <MovieList movies={filteredMovies} />
    </>
  );
}
