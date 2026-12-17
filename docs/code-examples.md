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
the component file, as shown by `MovieCardProps` below. Shared variant types
stay derived from `button-variants.ts`, rather than copied to `types/`.

## Button and ButtonLink usage

Use the native `Button` for actions and `ButtonLink` for navigation with button
styling. Import each directly from its file. The form owner handles submission
and supplies `isSubmitting`; shared UI components do not contain review/API logic.

```tsx
// components/reviews/review-actions.tsx

import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";

type ReviewActionsProps = {
  isSubmitting: boolean;
};

export function ReviewActions({ isSubmitting }: ReviewActionsProps) {
  return (
    <div className="flex gap-3">
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Gemmer..." : "Gem anmeldelse"}
      </Button>

      <ButtonLink href="/movies" variant="secondary">
        Annuller
      </ButtonLink>
    </div>
  );
}
```

`Button` defaults to `type="button"`; submit behavior must be explicit.
`ButtonLink` renders Next.js `Link` without a nested button or a disabled prop.
Both use `children`, native element props and the shared variant definition.
`className` controls external layout; visual changes use agreed variants.

## CVA variant definitions

Use CVA (`class-variance-authority`) for visual variants. The dependency is
agreed for implementation; add it when implementing variants if it is not
already installed. Do not mix CVA with custom class-map selection helpers.

Define shared base classes, variants and defaults with `cva`. Derive the prop
type with `VariantProps`. Keep a definition local when only one component
uses it; extract it when multiple components share it, as Button/ButtonLink do.

The following variant names and CSS values illustrate the mechanism, not an
agreed group design. Add only the variants and sizes a concrete task needs.

```ts
// components/ui/button-variants.ts

import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

export const getButtonClasses = cva(
  "rounded px-4 py-2",
  {
    variants: {
      variant: {
        primary: "bg-foreground text-background",
        secondary: "border",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export type ButtonVariantProps =
  VariantProps<typeof getButtonClasses>;
```

Keep styling this small until the task needs more. The text-only button does
not need flex alignment, gaps or decorative effects. Preserve browser keyboard
focus rather than adding a stack of ring/outline utilities; never suppress it
without a visible replacement. Add further states or responsive classes only
when required by the actual behavior or design.

Keep each component's own props in its separate file. Combine the native props
with the shared CVA type, rather than redefining the variant names:

```ts
// Prop types in components/ui/button.tsx

import type { ComponentProps } from "react";

import type { ButtonVariantProps } from "./button-variants";

type ButtonProps = ComponentProps<"button"> & ButtonVariantProps;
```

```ts
// Prop types in components/ui/button-link.tsx

import Link from "next/link";
import type { ComponentProps } from "react";

import type { ButtonVariantProps } from "./button-variants";

type ButtonLinkProps = ComponentProps<typeof Link> & ButtonVariantProps;
```

In both component implementations, import `getButtonClasses` from
`./button-variants` and set `className` to
`getButtonClasses({ variant, className })`. CVA combines these classes; use
variants for visual changes and reserve `className` for external layout.
Keep native disabled behavior in Button, not in the CVA variant model.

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
