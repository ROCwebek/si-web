import "server-only";

import { cookies } from "next/headers";

const cookieName = "access_token";

// Matches the backend JWT lifetime (expiresIn: "15m" in si-backend).
const maxAgeInSeconds = 15 * 60;

export async function setAccessToken(accessToken: string): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(cookieName, accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: maxAgeInSeconds,
  });
}

export async function getAccessToken(): Promise<string | undefined> {
  const cookieStore = await cookies();

  return cookieStore.get(cookieName)?.value;
}

export async function deleteAccessToken(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete(cookieName);
}
