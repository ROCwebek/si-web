import type { Metadata } from "next";

import { loginAction } from "@/app/actions/auth";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log ind",
};

export default function LoginPage() {
  return (
    <main className="flex flex-col gap-s p-s">
      <h1>Log ind</h1>
      <LoginForm action={loginAction} />
    </main>
  );
}
