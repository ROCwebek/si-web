import type { ReactNode } from "react";

type ErrorMessageProps = {
  id?: string;
  children: ReactNode;
};

export function ErrorMessage({ id, children }: ErrorMessageProps) {
  return (
    <p id={id} role="alert" className="text-sm text-warning-red">
      {children}
    </p>
  );
}
