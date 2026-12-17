import Link from "next/link";

import { Button } from "@/components/ui/button";

type AdminNavigationProps = {
  logoutAction?: () => Promise<void>;
};

export function AdminNavigation({ logoutAction }: AdminNavigationProps) {
  return (
    <nav
      aria-label="Administration"
      className="flex flex-wrap items-center gap-4 border-b border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-900"
    >
      <span className="text-xl font-bold text-[#4f46e5]">SeenIt</span>
      <Link href="/movies">Film</Link>
      <Link href="/users">Brugere</Link>
      <form action={logoutAction} className="ml-auto">
        <Button type="submit" variant="secondary" size="sm" disabled={!logoutAction}>
          Log ud
        </Button>
      </form>
    </nav>
  );
}
