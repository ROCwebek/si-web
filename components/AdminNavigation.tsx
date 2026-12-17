"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "/movies", label: "Film" },
  { href: "/users", label: "Brugere" },
];

export function AdminNavigation() {
  const pathname = usePathname();

  return (
    <header className="w-full border-b border-light-grey bg-white">
      <nav
        aria-label="Administration"
        className="mx-auto flex min-h-2xl max-w-[1440px] items-center gap-xl px-ml"
      >
        <div className="flex items-center gap-xs">
          <span className="text-2xl font-bold text-purple">SeenIt</span>
          <span className="rounded-full bg-red-background px-2xs py-4xs text-sm font-semibold text-red-text">
            Admin
          </span>
        </div>
        <div className="flex gap-ml text-lg">
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? (pathname === href ? "page" : "location") : undefined}
                className="border-b-2 border-transparent py-3xs font-semibold text-dark-grey hover:text-purple aria-[current]:border-purple aria-[current]:text-purple"
              >
                {label}
              </Link>
            );
          })}
        </div>
        <form action={logoutAction} className="ml-auto">
          <Button type="submit" variant="neutral" size="md">
            Log ud
          </Button>
        </form>
      </nav>
    </header>
  );
}
