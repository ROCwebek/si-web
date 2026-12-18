import { Suspense } from "react";
import type { ReactNode } from "react";

import { AdminNavigation } from "@/components/AdminNavigation";
import { LoadingMessage } from "@/components/ui/LoadingMessage";
import { requireAdmin } from "@/lib/require-admin";

type AdminLayoutProps = {
  children: ReactNode;
};

async function AdminContent({ children }: AdminLayoutProps) {
  await requireAdmin();

  return (
    <>
      <AdminNavigation />
      {children}
    </>
  );
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <Suspense fallback={<LoadingMessage>Kontrollerer adgang...</LoadingMessage>}>
      <AdminContent>{children}</AdminContent>
    </Suspense>
  );
}
