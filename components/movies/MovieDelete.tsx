"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import type { MovieDeleteState } from "@/types/movie";

type MovieDeleteProps = {
  action: (
    state: MovieDeleteState,
    formData: FormData,
  ) => Promise<MovieDeleteState>;
  movieId: string;
  movieTitle: string;
};

const initialState: MovieDeleteState = {
  error: "",
};

export function MovieDelete({ action, movieId, movieTitle }: MovieDeleteProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [isConfirming, setIsConfirming] = useState(false);

  if (!isConfirming) {
    return (
      <Button variant="dangerOutline" onClick={() => setIsConfirming(true)}>
        Slet film
      </Button>
    );
  }

  return (
    <form action={formAction} className="flex flex-col items-start gap-xs">
      <input type="hidden" name="movie_id" value={movieId} />

      <p>
        Er du sikker på, at du vil slette «{movieTitle}»? Det kan ikke
        fortrydes.
      </p>

      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}

      <div className="flex gap-xs">
        <Button type="submit" variant="danger" disabled={isPending}>
          {isPending ? "Sletter..." : "Ja, slet film"}
        </Button>
        <Button
          variant="neutral"
          onClick={() => setIsConfirming(false)}
          disabled={isPending}
          autoFocus
        >
          Annuller
        </Button>
      </div>
    </form>
  );
}
