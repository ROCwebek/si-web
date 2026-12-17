import "server-only";

import type { AuthProfile, LoginInput, LoginResponse } from "@/types/auth";

import { getApiUrl } from "./api-url";

export async function login(input: LoginInput): Promise<LoginResponse> {
  const response = await fetch(getApiUrl("auth/login"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Login failed (HTTP ${response.status}).`);
  }

  return response.json();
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
