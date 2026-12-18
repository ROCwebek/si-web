import type { User, UserDeleteState } from "@/types/user";

import { UserDelete } from "./UserDelete";

type UserListProps = {
  users: User[];
  currentUserId: string;
  deleteAction: (
    state: UserDeleteState,
    formData: FormData,
  ) => Promise<UserDeleteState>;
};

export function UserList({
  users,
  currentUserId,
  deleteAction,
}: UserListProps) {
  if (users.length === 0) {
    return <p>Der blev ikke fundet nogen brugere.</p>;
  }

  return (
    <ul className="flex flex-col gap-s">
      {users.map((user) => (
        <li
          key={user.user_pk}
          className="flex flex-wrap items-start justify-between gap-s rounded-lg border border-light-grey bg-white p-s"
        >
          <div className="wrap-anywhere">
            <h2 className="font-semibold">{user.user_name}</h2>
            <p>{user.user_email}</p>
            <p>Rolle: {user.role}</p>
          </div>

          {user.user_pk !== currentUserId && (
            <UserDelete
              action={deleteAction}
              userId={user.user_pk}
              userName={user.user_name}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
