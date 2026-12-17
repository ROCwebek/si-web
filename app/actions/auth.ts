"use server";

import { redirect } from "next/navigation";

import { login } from "@/lib/api/auth";
import { deleteAccessToken, setAccessToken } from "@/lib/session";
import type { LoginFormState } from "@/types/auth";

export async function loginAction(
  _previousState: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const result = await login({ email, password });

  if (!result.ok) {
    return { error: result.error, email };
  }

  await setAccessToken(result.data.access_token);

  redirect("/");
}

export async function logoutAction(): Promise<void> {
  await deleteAccessToken();

  redirect("/login");
}
