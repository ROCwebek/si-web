"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import type { ReviewDeleteState } from "@/types/review";

type ReviewDeleteProps = {
  action: (
    state: ReviewDeleteState,
    formData: FormData,
  ) => Promise<ReviewDeleteState>;
  movieId: string;
  userId: string;
  userName: string;
};

const initialState: ReviewDeleteState = {
  error: "",
};

export function ReviewDelete({
  action,
  movieId,
  userId,
  userName,
}: ReviewDeleteProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [isConfirming, setIsConfirming] = useState(false);

  if (!isConfirming) {
    return (
      <Button
        variant="dangerOutline"
        size="sm"
        aria-label={`Slet anmeldelse fra ${userName}`}
        onClick={() => setIsConfirming(true)}
      >
        Slet anmeldelse
      </Button>
    );
  }

  return (
    <form action={formAction} className="flex flex-col items-start gap-xs">
      <input type="hidden" name="movie_id" value={movieId} />
      <input type="hidden" name="user_id" value={userId} />

      <p>
        Er du sikker på, at du vil slette anmeldelsen fra «{userName}»? Det
        kan ikke fortrydes.
      </p>

      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}

      <div className="flex gap-xs">
        <Button type="submit" variant="danger" size="sm" disabled={isPending}>
          {isPending ? "Sletter..." : "Ja, slet anmeldelse"}
        </Button>
        <Button
          variant="neutral"
          size="sm"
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
