"use server";

import { revalidatePath } from "next/cache";

import { deleteUser } from "@/lib/api/users";
import { requireAdmin } from "@/lib/require-admin";
import type { DeleteState } from "@/types/delete";

const deleteFailedState: DeleteState = {
  error: "Kunne ikke slette brugeren. Prøv igen senere.",
};

export async function deleteUserAction(
  _previousState: DeleteState,
  formData: FormData,
): Promise<DeleteState> {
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
