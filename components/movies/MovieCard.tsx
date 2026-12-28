import Image from "next/image";

import { Button } from "@/components/ui/Button";
import type { Movie } from "@/types/movie";

type MovieCardProps = {
  movie: Movie;
};

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-lg border border-light-grey bg-white text-[#1b1f2a] transition hover:-translate-y-4xs hover:shadow-md">
      <div className="relative aspect-2/3 bg-light-grey">
        {movie.poster_url ? (
          <Image
            src={movie.poster_url}
            alt=""
            fill
            sizes="(min-width: 1280px) 17vw, (min-width: 768px) 25vw, 50vw"
            className="object-cover"
          />
        ) : (
          <p className="absolute inset-0 flex items-center justify-center p-xs text-center text-xs text-dark-grey">
            Ingen filmplakat
          </p>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3xs p-2xs">
        <div className="flex flex-col gap-4xs">
          <h2 className="line-clamp-2 text-sm font-semibold">{movie.title}</h2>
          <p className="text-xs text-dark-grey">{movie.release_year}</p>
          {movie.genres.length > 0 && (
            <ul className="flex flex-wrap gap-4xs">
              {movie.genres.map((genre) => (
                <li
                  key={genre.genre_pk}
                  className="rounded-full bg-light-grey px-3xs py-4xs text-xs text-dark-grey"
                >
                  {genre.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <Button
          href={`/movies/${movie.movie_pk}`}
          size="sm"
          className="mt-auto w-full after:absolute after:inset-0"
        >
          Gå til film
        </Button>
      </div>
    </article>
  );
}
