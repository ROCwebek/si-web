import { Avatar } from "@/components/ui/Avatar";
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
    <div className="overflow-x-auto rounded-lg border border-light-grey bg-white">
      <table className="w-full text-left">
        <thead className="border-b border-light-grey text-dark-grey">
          <tr>
            <th scope="col" className="p-s font-semibold">
              Navn
            </th>
            <th scope="col" className="p-s font-semibold">
              E-mail
            </th>
            <th scope="col" className="p-s font-semibold">
              Rolle
            </th>
            <th scope="col" className="p-s">
              <span className="sr-only">Handlinger</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.user_pk}
              className="border-b border-light-grey last:border-b-0"
            >
              <td className="p-s">
                <div className="flex items-center gap-xs">
                  <Avatar />
                  <span className="font-semibold">{user.user_name}</span>
                </div>
              </td>
              <td className="p-s">{user.user_email}</td>
              <td className="p-s">{user.role}</td>
              <td className="p-s text-right">
                {user.user_pk !== currentUserId && (
                  <UserDelete
                    action={deleteAction}
                    userId={user.user_pk}
                    userName={user.user_name}
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
