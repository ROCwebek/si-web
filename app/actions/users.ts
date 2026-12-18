"use server";

import { revalidatePath } from "next/cache";

import { deleteUser } from "@/lib/api/users";
import { requireAdmin } from "@/lib/require-admin";
import type { UserDeleteState } from "@/types/user";

const deleteFailedState: UserDeleteState = {
  error: "Kunne ikke slette brugeren. Prøv igen senere.",
};

export async function deleteUserAction(
  _previousState: UserDeleteState,
  formData: FormData,
): Promise<UserDeleteState> {
  const accessToken = await requireAdmin();
  const userId = String(formData.get("user_id") ?? "").trim();

  if (!userId) {
    return deleteFailedState;
  }

  try {
    await deleteUser(userId, accessToken);
  } catch {
    return deleteFailedState;
  }

  revalidatePath("/users");

  return { error: "" };
}
