import "server-only";

import type { LoginInput, LoginResponse } from "@/types/auth";

import { apiFetch } from "./client";

type ErrorResponse = {
  message: string | string[];
};

type LoginResult =
  | { ok: true; data: LoginResponse }
  | { ok: false; error: string };

export async function login(input: LoginInput): Promise<LoginResult> {
  const response = await apiFetch("auth/login", { method: "POST", body: input });

  if (response.status === 400 || response.status === 401) {
    const body: ErrorResponse = await response.json();

    return {
      ok: false,
      error: Array.isArray(body.message) ? body.message.join(", ") : body.message,
    };
  }

  if (!response.ok) {
    throw new Error(`Login failed (HTTP ${response.status}).`);
  }

  return { ok: true, data: await response.json() };
}
