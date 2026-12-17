import type { ReactNode } from "react";
import type { Review } from "@/types/review";

type ReviewCardProps = {
  review: Pick<Review, "user_name" | "rating" | "review">;
  actions?: ReactNode;
};

export function ReviewCard({ review, actions }: ReviewCardProps) {
  return (
    <article className="flex min-w-0 flex-col gap-xs rounded-lg border border-light-grey bg-white p-s text-md text-[#1b1f2a] [overflow-wrap:anywhere] lg:p-sm">
      <header className="flex items-start justify-between gap-s font-bold">
        <h3>{review.user_name}</h3>
        <span className="flex shrink-0 items-center gap-4xs text-orange">
          <span aria-hidden="true" className="text-lg leading-none">★</span>
          <span className="sr-only">Bedømmelse</span>
          {review.rating}
          <span className="sr-only">ud af 5 stjerner</span>
        </span>
      </header>
      {review.review && (
        <p className="leading-relaxed whitespace-pre-wrap">{review.review}</p>
      )}
      {actions && <footer className="mt-auto flex flex-wrap gap-3xs">{actions}</footer>}
    </article>
  );
}
