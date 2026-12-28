import Image from "next/image";
import type { ReactNode } from "react";

import type { Movie } from "@/types/movie";

type MovieDetailsProps = {
  movie: Movie;
  actions?: ReactNode;
};

export function MovieDetails({ movie, actions }: MovieDetailsProps) {
  return (
    <article className="grid grid-cols-3 overflow-hidden rounded-lg border border-light-grey bg-white text-[#1b1f2a] md:grid-cols-4 xl:grid-cols-6">
      <div className="relative col-span-1 aspect-2/3 bg-light-grey">
        {movie.poster_url ? (
          <Image
            src={movie.poster_url}
            alt={`Plakat for ${movie.title}`}
            fill
            sizes="(min-width: 1280px) 17vw, (min-width: 768px) 25vw, 33vw"
            className="object-cover"
          />
        ) : (
          <p className="absolute inset-0 flex items-center justify-center p-xs text-center text-xs text-dark-grey">
            Ingen filmplakat
          </p>
        )}
      </div>

      <div className="col-span-2 flex min-w-0 flex-col gap-xs p-s wrap-anywhere md:col-span-3 lg:p-sm xl:col-span-5">
        <div className="flex flex-col gap-4xs">
          <h1 className="text-3xl font-semibold">{movie.title}</h1>
          <p className="text-sm text-dark-grey">
            {movie.release_year}
            {movie.runtime_minutes !== null && ` · ${movie.runtime_minutes} min`}
          </p>
        </div>

        {movie.genres.length > 0 && (
          <ul className="flex flex-wrap gap-4xs">
            {movie.genres.map((genre) => (
              <li
                key={genre.genre_pk}
                className="rounded-full bg-light-grey px-3xs py-4xs text-sm text-dark-grey"
              >
                {genre.name}
              </li>
            ))}
          </ul>
        )}

        <p>{movie.description ?? "Ingen beskrivelse."}</p>

        {actions && (
          <footer className="mt-auto flex flex-wrap gap-3xs">{actions}</footer>
        )}
      </div>
    </article>
  );
}
