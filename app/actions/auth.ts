"use server";

import { redirect } from "next/navigation";

import { login } from "@/lib/api/auth";
import { getMyProfile } from "@/lib/api/users";
import { deleteAccessToken, setAccessToken } from "@/lib/session";
import type { LoginFormState } from "@/types/auth";

export async function loginAction(
  _previousState: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  try {
    const result = await login({ email, password });

    if (!result.ok) {
      return { error: result.error, email };
    }

    const profile = await getMyProfile(result.data.access_token);

    if (profile?.role !== "admin") {
      return { error: "Kun administratorer kan logge ind her.", email };
    }

    await setAccessToken(result.data.access_token);
  } catch {
    return { error: "Kunne ikke logge ind. Prøv igen senere.", email };
  }

  redirect("/movies");
}

export async function logoutAction(): Promise<void> {
  await deleteAccessToken();

  redirect("/login");
}
