# Code examples

Read the relevant examples before creating or changing components, types or
page composition. Follow their naming, imports, props and responsibilities.
The repository rules are in [AGENTS.md](../AGENTS.md).

These are reference patterns, not existing implementations or a feature
checklist. They do not authorize creating all the illustrated files. Adapt
them to the actual task and backend contract. When real components are
approved, prefer linking to those implementations instead of keeping copies.

## Shared types and local props

Group shared domain/API types in `types/<domain>.ts`. The example below lists
only fields currently consumed by the UI; the API may return more fields.
Extend the type when the application needs them, following the backend.

```ts
// types/movie.ts

export type Movie = {
  movie_pk: string;
  title: string;
  poster_url: string | null;
};
```

Import shared types with `import type`. Keep the component-specific props in
the component file, as shown by `MovieCardProps` below. Variant types stay
derived from their local CVA definition rather than copied to `types/`.

## One Button for actions and navigation

Use one named `Button` component. `href` selects Next.js `Link`; without `href`,
it renders a native button. Both branches use the same local CVA definition.
The form owner handles submission and supplies pending state; Button has no
API, session or domain logic.

These examples describe the agreed target API. The current implementation is
still `components/ui/button.tsx` and supports buttons only. Implement and rename
it to `Button.tsx` when that component task is requested; do not create or change
application code merely because it appears in this documentation.

```tsx
// components/reviews/ReviewActions.tsx

import { Button } from "@/components/ui/Button";

type ReviewActionsProps = {
  isSubmitting: boolean;
};

export function ReviewActions({ isSubmitting }: ReviewActionsProps) {
  return (
    <div className="flex gap-3">
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Gemmer..." : "Gem anmeldelse"}
      </Button>

      <Button href="/movies" variant="secondary">
        Annuller
      </Button>
    </div>
  );
}
```

Ordinary text links still use `next/link` directly. Link-style Buttons do not
accept `disabled` or button `type`; omit the link when navigation is unavailable.
Never nest a button inside a link or the reverse. No separate `ButtonLink`,
`asChild` API or generic polymorphic component is needed.

## Local CVA definition and native props

Use CVA (`class-variance-authority`) and derive variant props with `VariantProps`.
Keep the styles and prop definitions in the Button file because one component
owns both rendering branches. Do not add a separate `button-variants.ts` for this.

The following classes illustrate the mechanism using existing theme tokens;
they do not replace the implementation's agreed design or existing variants.
Keep base styles minimal and add only variants/sizes required by actual tasks.

```tsx
// components/ui/Button.tsx

import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";

const getButtonClasses = cva("rounded-md px-s py-3xs", {
  variants: {
    variant: {
      primary: "bg-purple text-white",
      secondary: "border border-purple text-purple",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

type NativeButtonProps = ComponentProps<"button"> & {
  href?: never;
};

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "href" | "type"> & {
  href: string;
  disabled?: never;
  type?: never;
};

type ButtonProps = VariantProps<typeof getButtonClasses> &
  (NativeButtonProps | LinkButtonProps);

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, className, ...linkProps } = props;

    return (
      <Link
        className={getButtonClasses({ variant, className })}
        {...linkProps}
      />
    );
  }

  const { variant, className, type = "button", ...buttonProps } = props;

  return (
    <button
      type={type}
      className={getButtonClasses({ variant, className })}
      {...buttonProps}
    />
  );
}
```

Use a string `href` for the project's link destinations. The union preserves
the remaining native props for each element. The `href` check narrows
the branch without `any` or type assertions. `children` passes through with the
other native props. Explicit submit buttons use `type="submit"`; normal buttons
default to `type="button"`.

CVA combines the classes. Reserve `className` for external layout and variants
for internal appearance. Preserve browser keyboard focus; do not add decorative
states or remove outlines automatically.

See the [CVA variant guide](https://cva.style/getting-started/variants/) and
[type extraction](https://cva.style/getting-started/typescript/) for the API.

## A typed domain component

The component receives data and renders it. It has no API calls or unnecessary
state. The backend's nullable `poster_url` is handled explicitly.

```tsx
// components/movies/movie-card.tsx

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

        <h2 className="mt-2">{movie.title}</h2>
      </Link>
    </article>
  );
}
```

`alt=""` is intentional here: the visible movie title already describes the
link destination. Use descriptive alt text when an image conveys information
not otherwise available in nearby text.

The `sizes` value matches the two-column/four-column grid below. Adjust it to
the actual layout. External image sources must be allowed through specific
`remotePatterns`; do not bypass optimization or permit arbitrary sources just
to silence a configuration error. The poster aspect ratio is illustrative and
must follow the actual design. Use canonical Tailwind utilities such as
`aspect-2/3` when available, reserving arbitrary-value syntax for values without
an equivalent utility. Tailwind IntelliSense may suggest these simplifications;
those editor hints are not necessarily reported by the project's ESLint command.

## Server-side page composition

Pages compose components and load their initial data. This example assumes a
`getMovies(): Promise<Movie[]>` function in `lib/api/movies.ts`, implemented
against the actual backend when needed. It does not define a new endpoint.
Let request failures propagate to error handling; an empty array means a
successful response containing no movies.

```tsx
// app/movies/page.tsx

import { MovieCard } from "@/components/movies/movie-card";
import { getMovies } from "@/lib/api/movies";

export default async function MoviesPage() {
  const movies = await getMovies();

  return (
    <main>
      <h1 className="mb-6">Film</h1>

      {movies.length === 0 ? (
        <p>Der blev ikke fundet nogen film.</p>
      ) : (
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.movie_pk} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}
```

Ordinary components use named exports; route files use Next.js conventions.
This page is async because it awaits data, not because all pages must be async.
Keep interactivity inside the necessary Client Component. Use `next/link` for
ordinary navigation; use `router.push` or `router.replace` from
`next/navigation` when navigation must follow successful client-side logic.
