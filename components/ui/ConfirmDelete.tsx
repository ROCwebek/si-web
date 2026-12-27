"use client";

import { useActionState, useState } from "react";
import type { ReactNode } from "react";

import type { DeleteAction } from "@/types/delete";

import { Button } from "./Button";
import { ErrorMessage } from "./ErrorMessage";

type ConfirmDeleteProps = {
  action: DeleteAction;
  // Sent to the action as hidden form fields, e.g. { movie_id: "..." }
  fields: Record<string, string>;
  label: string;
  // Says what is deleted when the label alone doesn't, e.g. in a table
  ariaLabel?: string;
  size?: "sm" | "md";
  // The question to confirm
  children: ReactNode;
};

export function ConfirmDelete({
  action,
  fields,
  label,
  ariaLabel,
  size,
  children,
}: ConfirmDeleteProps) {
  const [state, formAction, isPending] = useActionState(action, { error: "" });
  const [isConfirming, setIsConfirming] = useState(false);

  if (!isConfirming) {
    return (
      <Button
        variant="dangerOutline"
        size={size}
        aria-label={ariaLabel}
        onClick={() => setIsConfirming(true)}
      >
        {label}
      </Button>
    );
  }

  return (
    <form action={formAction} className="flex flex-col items-start gap-xs">
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}

      <p>{children}</p>

      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}

      <div className="flex gap-xs">
        <Button type="submit" variant="danger" size={size} disabled={isPending}>
          {isPending ? "Sletter..." : `Ja, ${label.toLowerCase()}`}
        </Button>
        <Button
          variant="neutral"
          size={size}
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
