import "server-only";

import type { User } from "@/types/user";

import { getApiUrl } from "./api-url";

export async function getUsers(accessToken: string): Promise<User[]> {
  const response = await fetch(getApiUrl("users"), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Users request failed (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function getMyProfile(accessToken: string): Promise<User | null> {
  const response = await fetch(getApiUrl("users/my-profile"), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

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
  const response = await fetch(getApiUrl(`users/${encodeURIComponent(userId)}`), {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`User deletion failed (HTTP ${response.status}).`);
  }
}
