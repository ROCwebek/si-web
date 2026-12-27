import "server-only";

import type { User } from "@/types/user";

import { apiFetch, apiRequest } from "./client";

export async function getUsers(accessToken: string): Promise<User[]> {
  const response = await apiRequest("users", { accessToken });

  return response.json();
}

export async function getMyProfile(accessToken: string): Promise<User | null> {
  const response = await apiFetch("users/my-profile", { accessToken });

  if (response.status === 401 || response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`User profile request failed (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function deleteUser(
  userId: string,
  accessToken: string,
): Promise<void> {
  await apiRequest(`users/${encodeURIComponent(userId)}`, {
    method: "DELETE",
    accessToken,
  });
}
