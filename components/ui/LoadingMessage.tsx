import type { ReactNode } from "react";

type LoadingMessageProps = {
  children: ReactNode;
};

export function LoadingMessage({ children }: LoadingMessageProps) {
  return <p role="status">{children}</p>;
}
