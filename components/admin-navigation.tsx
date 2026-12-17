import Link from "next/link";

import { Button } from "@/components/ui/Button";

type AdminNavigationProps = {
  logoutAction?: () => Promise<void>;
};

export function AdminNavigation({ logoutAction }: AdminNavigationProps) {
  return (
    <nav
      aria-label="Administration"
      className="border-b border-gray-200 bg-white text-gray-900"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-3 text-sm font-semibold lg:gap-8 lg:px-8 lg:py-4 lg:text-base">
        <span className="text-xl lg:text-2xl font-bold text-[#4f46e5]">SeenIt</span>
        <Link href="/movies">Film</Link>
        <Link href="/users">Brugere</Link>
        <form action={logoutAction} className="ml-auto">
          <Button type="submit" variant="secondary" size="sm" disabled={!logoutAction}>
            Log ud
          </Button>
        </form>
      </div>
    </nav>
  );
}
