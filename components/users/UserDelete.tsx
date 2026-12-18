"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import type { UserDeleteState } from "@/types/user";

type UserDeleteProps = {
  action: (
    state: UserDeleteState,
    formData: FormData,
  ) => Promise<UserDeleteState>;
  userId: string;
  userName: string;
};

const initialState: UserDeleteState = {
  error: "",
};

export function UserDelete({ action, userId, userName }: UserDeleteProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [isConfirming, setIsConfirming] = useState(false);

  if (!isConfirming) {
    return (
      <Button
        variant="dangerOutline"
        size="sm"
        aria-label={`Slet ${userName}`}
        onClick={() => setIsConfirming(true)}
      >
        Slet
      </Button>
    );
  }

  return (
    <form action={formAction} className="flex flex-col items-start gap-xs">
      <input type="hidden" name="user_id" value={userId} />

      <p>Slet «{userName}»? Det kan ikke fortrydes.</p>

      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}

      <div className="flex gap-xs">
        <Button type="submit" variant="danger" size="sm" disabled={isPending}>
          {isPending ? "Sletter..." : "Ja, slet"}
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
