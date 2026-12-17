"use client";

import { useActionState, useState } from "react";
import type { SubmitEvent } from "react";

import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { InputField } from "@/components/ui/InputField";
import type { LoginFormState } from "@/types/auth";

type LoginFormProps = {
  action: (state: LoginFormState, formData: FormData) => Promise<LoginFormState>;
};

type FieldName = "email" | "password";

type FieldErrors = Partial<Record<FieldName, string>>;

const initialState: LoginFormState = {
  error: "",
  email: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(name: FieldName, value: string): string {
  if (name === "email") {
    return emailPattern.test(value) ? "" : "Indtast en gyldig e-mailadresse";
  }

  return value ? "" : "Indtast din adgangskode";
}

export function LoginForm({ action }: LoginFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function validate(name: FieldName, value: string) {
    setFieldErrors((errors) => ({ ...errors, [name]: validateField(name, value) }));
  }

  function revalidate(name: FieldName, value: string) {
    if (fieldErrors[name]) {
      validate(name, value);
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    const errors: FieldErrors = {
      email: validateField("email", String(formData.get("email") ?? "")),
      password: validateField("password", String(formData.get("password") ?? "")),
    };

    setFieldErrors(errors);

    if (errors.email || errors.password) {
      event.preventDefault();
    }
  }

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-s"
    >
      <InputField
        id="email"
        name="email"
        type="email"
        label="E-mail"
        placeholder="din@email.dk"
        autoComplete="email"
        defaultValue={state.email}
        required
        error={fieldErrors.email}
        onBlur={(event) => validate("email", event.currentTarget.value)}
        onChange={(event) => revalidate("email", event.currentTarget.value)}
      />

      <InputField
        id="password"
        name="password"
        type="password"
        label="Adgangskode"
        placeholder="Din adgangskode"
        autoComplete="current-password"
        required
        error={fieldErrors.password}
        onBlur={(event) => validate("password", event.currentTarget.value)}
        onChange={(event) => revalidate("password", event.currentTarget.value)}
      />

      {state.error && <ErrorMessage>{state.error}</ErrorMessage>}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Logger ind..." : "Log ind"}
      </Button>
    </form>
  );
}
