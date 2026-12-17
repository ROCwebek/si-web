import "server-only";

import type { AuthProfile, LoginInput, LoginResponse } from "@/types/auth";

import { getApiUrl } from "./api-url";

type ErrorResponse = {
  message: string | string[];
};

type LoginResult =
  | { ok: true; data: LoginResponse }
  | { ok: false; error: string };

export async function login(input: LoginInput): Promise<LoginResult> {
  const response = await fetch(getApiUrl("auth/login"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
    cache: "no-store",
  });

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

export async function getAuthProfile(accessToken: string): Promise<AuthProfile> {
  const response = await fetch(getApiUrl("auth/profile"), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Auth profile request failed (HTTP ${response.status}).`);
  }

  return response.json();
}
