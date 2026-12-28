import "server-only";

import { redirect } from "next/navigation";

import { getMyProfile } from "@/lib/api/users";
import { getAccessToken } from "@/lib/session";

export async function requireAdmin(): Promise<string> {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    redirect("/login");
  }

  const profile = await getMyProfile(accessToken);

  if (profile?.role !== "admin") {
    redirect("/login");
  }

  return accessToken;
}
