import { Button } from "@/components/ui/Button";

type ReviewCardProps = {
  user_name: string;
  rating: number;
  review: string;
  onRequestRemove?: () => void;
};

export function ReviewCard({
  user_name,
  rating,
  review,
  onRequestRemove,
}: ReviewCardProps) {
  return (
    <article className="flex flex-col items-start gap-2 rounded-xl border border-gray-200 bg-white p-4 text-gray-900 lg:gap-4 lg:p-6">
      <header className="flex w-full justify-between gap-3 font-bold lg:text-lg">
        <h3 className="wrap-anywhere">{user_name}</h3>
        <span className="shrink-0 text-amber-700">
          <span aria-hidden="true">★ </span>
          {rating}
          <span className="sr-only"> ud af 5 stjerner</span>
        </span>
      </header>
      {review && <p className="w-full grow whitespace-pre-wrap wrap-anywhere lg:leading-7">{review}</p>}
      <Button
        variant="dangerOutline"
        size="sm"
        onClick={onRequestRemove}
        disabled={!onRequestRemove}
        aria-label={`Fjern review fra ${user_name}`}
      >
        Fjern review
      </Button>
    </article>
  );
} 
