import { Avatar } from "@/components/ui/Avatar";
import { ConfirmDelete } from "@/components/ui/ConfirmDelete";
import type { DeleteAction } from "@/types/delete";
import type { User } from "@/types/user";

type UserListProps = {
  users: User[];
  currentUserId: string;
  deleteAction: DeleteAction;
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
              className="border-b border-light-grey last:border-b-0 text-[#000]"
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
                  <ConfirmDelete
                    action={deleteAction}
                    fields={{ user_id: user.user_pk }}
                    label="Slet"
                    ariaLabel={`Slet ${user.user_name}`}
                    size="sm"
                  >
                    Slet «{user.user_name}»? Det kan ikke fortrydes.
                  </ConfirmDelete>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
