import { Suspense } from "react";
import type { ReactNode } from "react";

import { AdminNavigation } from "@/components/AdminNavigation";

type AdminLayoutProps = {
  children: ReactNode;
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <>
      <Suspense fallback={null}>
        <AdminNavigation />
      </Suspense>
      {children}
    </>
  );
}
