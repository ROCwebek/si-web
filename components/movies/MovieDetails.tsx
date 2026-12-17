import Image from "next/image";

import type { Movie } from "@/types/movie";

type MovieDetailsProps = {
  movie: Movie;
};

export function MovieDetails({ movie }: MovieDetailsProps) {
  return (
    <article className="grid grid-cols-3 gap-s lg:grid-cols-4">
      <div className="relative col-span-1 aspect-2/3">
        {movie.poster_url ? (
          <Image
            src={movie.poster_url}
            alt={`Plakat for ${movie.title}`}
            fill
            sizes="(min-width: 1024px) 25vw, 33vw"
            className="object-cover"
          />
        ) : (
          <p>Ingen filmplakat</p>
        )}
      </div>

      <div className="col-span-2 lg:col-span-3">
        <h1 className="text-3xl font-semibold">{movie.title}</h1>
        <p>
          {movie.release_year}
          {movie.runtime_minutes !== null && ` · ${movie.runtime_minutes} min`}
        </p>
        {movie.genres.length > 0 && (
          <p>{movie.genres.map((genre) => genre.name).join(", ")}</p>
        )}
        <p className="mt-s">{movie.description ?? "Ingen beskrivelse."}</p>
      </div>
    </article>
  );
}
