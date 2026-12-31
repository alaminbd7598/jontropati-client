import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthPanel, Or } from "@/components/auth/auth-panel";
import { GoogleButton } from "@/components/auth/google-button";
import { LoginForm } from "@/components/auth/login-form";
import { googleReady } from "@/lib/auth";
import { getUser } from "@/lib/session";
import { safePath } from "@/lib/validation";

export const metadata: Metadata = { title: "Login" };

const ERRORS: Record<string, string> = {
  account_not_linked: "This email already has a password account. Please log in with your password below.",
  access_denied: "Google login was cancelled.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const next = safePath(params.next);
  if (await getUser()) redirect(next);
  return (
    <AuthPanel title="Welcome back" text="Log in to book equipment and see your rentals.">
      {params.error && (
        <p role="alert" className="mb-5 rounded border border-[var(--bad)] p-3 font-medium text-[var(--bad)]">
          {ERRORS[params.error] ?? "We could not log you in. Please try again."}
        </p>
      )}
      <LoginForm next={next} />
      {googleReady && <><Or /><GoogleButton next={next} /></>}
      <p className="mt-6 text-center">
        New here?{" "}
        <Link href={next === "/" ? "/register" : `/register?next=${encodeURIComponent(next)}`} className="inline-block py-2 font-semibold text-link underline">
          Create an account
        </Link>
      </p>
    </AuthPanel>
  );
}
