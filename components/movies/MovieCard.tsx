import Image from "next/image";
import Link from "next/link";

import type { Movie } from "@/types/movie";

type MovieCardProps = {
  movie: Movie;
};

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <article>
      <Link href={`/movies/${movie.movie_pk}`} className="block">
        <div className="relative aspect-2/3">
          {movie.poster_url ? (
            <Image
              src={movie.poster_url}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          ) : (
            <p>Ingen filmplakat</p>
          )}
        </div>

        <h2 className="mt-3xs">{movie.title}</h2>
        <p>{movie.release_year}</p>
        {movie.genres.length > 0 && (
          <p>{movie.genres.map((genre) => genre.name).join(", ")}</p>
        )}
      </Link>
    </article>
  );
}
