import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { deleteUserAction } from "@/app/actions/users";
import { UserList } from "@/components/users/UserList";
import { getMyProfile, getUsers } from "@/lib/api/users";
import { requireAdmin } from "@/lib/require-admin";

export const metadata: Metadata = {
  title: "Brugere",
};

export default async function UsersPage() {
  const accessToken = await requireAdmin();
  const [users, profile] = await Promise.all([
    getUsers(accessToken),
    getMyProfile(accessToken),
  ]);

  if (!profile) {
    redirect("/login");
  }

  return (
    <main className="p-s max-w-[1440px] w-full m-auto">
      <h1 className="mb-s text-3xl font-semibold">Brugere</h1>
      <UserList
        users={users}
        currentUserId={profile.user_pk}
        deleteAction={deleteUserAction}
      />
    </main>
  );
}
