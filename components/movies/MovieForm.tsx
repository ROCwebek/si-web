"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { InputField } from "@/components/ui/InputField";
import type { Genre } from "@/types/genre";
import type { MovieFormState } from "@/types/movie";

type MovieFormProps = {
  action: (state: MovieFormState, formData: FormData) => Promise<MovieFormState>;
  genres: Genre[];
};

const initialState: MovieFormState = {
  error: "",
  values: {
    title: "",
    release_year: "",
    description: "",
    runtime_minutes: "",
    poster_url: "",
    genre_ids: [],
  },
};

export function MovieForm({ action, genres }: MovieFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [selectedIds, setSelectedIds] = useState(state.values.genre_ids);
  const sortedGenres = [...genres].sort((a, b) => a.name.localeCompare(b.name, "da"));
  const selectedNames = sortedGenres
    .filter((genre) => selectedIds.includes(genre.genre_pk))
    .map((genre) => genre.name);

  return (
    <form action={formAction} className="flex flex-col gap-s">
      <InputField
        id="title"
        name="title"
        label="Titel"
        placeholder="Filmens titel"
        defaultValue={state.values.title}
        maxLength={179}
        required
      />

      <InputField
        id="release_year"
        name="release_year"
        type="number"
        label="Udgivelsesår"
        placeholder="2026"
        defaultValue={state.values.release_year}
        min={1}
        max={9999}
        step={1}
        required
      />

      <div className="flex flex-col gap-4xs">
        <label htmlFor="description">Beskrivelse</label>
        <textarea
          id="description"
          name="description"
          defaultValue={state.values.description}
          rows={5}
          className="rounded-md border border-dark-grey px-xs py-3xs"
        />
      </div>

      <InputField
        id="runtime_minutes"
        name="runtime_minutes"
        type="number"
        label="Spilletid i minutter"
        placeholder="120"
        defaultValue={state.values.runtime_minutes}
        min={1}
        step={1}
      />

      <InputField
        id="poster_url"
        name="poster_url"
        type="url"
        label="Plakat-URL fra TMDB"
        placeholder="https://image.tmdb.org/t/p/w500/..."
        defaultValue={state.values.poster_url}
        pattern="https://image\.tmdb\.org/t/p/.+"
        title="Brug en billedadresse fra https://image.tmdb.org/t/p/"
      />

      <fieldset>
        <legend className="mb-4xs">Genrer</legend>
        {genres.length === 0 ? (
          <p>Der er ingen genrer at vælge.</p>
        ) : (
          <details
            className="rounded-md border border-dark-grey"
            onBlur={(event) => {
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                event.currentTarget.open = false;
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary className="cursor-pointer px-xs py-3xs">
              {selectedNames.join(", ") || "Vælg en eller flere genrer"}
            </summary>
            <div className="max-h-[240px] overflow-y-auto border-t border-light-grey">
              {sortedGenres.map(({ genre_pk: id, name }) => (
                <label
                  key={id}
                  className="flex cursor-pointer items-center gap-3xs px-xs py-3xs hover:bg-purple/10"
                >
                  <input
                    type="checkbox"
                    name="genre_ids"
                    value={id}
                    checked={selectedIds.includes(id)}
                    onChange={(event) => {
                      const checked = event.target.checked;
                      setSelectedIds((ids) =>
                        checked ? [...ids, id] : ids.filter((item) => item !== id),
                      );
                    }}
                    className="accent-purple"
                  />
                  {name}
                </label>
              ))}
            </div>
          </details>
        )}
      </fieldset>

      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}

      <div className="flex gap-xs">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Gemmer..." : "Opret film"}
        </Button>
        <Button href="/movies" variant="secondary">
          Annuller
        </Button>
      </div>
    </form>
  );
}
