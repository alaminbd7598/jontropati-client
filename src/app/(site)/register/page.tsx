import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthPanel, Or } from "@/components/auth/auth-panel";
import { GoogleButton } from "@/components/auth/google-button";
import { RegisterForm } from "@/components/auth/register-form";
import { googleReady } from "@/lib/auth";
import { getUser } from "@/lib/session";
import { safePath } from "@/lib/validation";

export const metadata: Metadata = { title: "Register" };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const next = safePath(params.next);
  if (await getUser()) redirect(next);
  return (
    <AuthPanel title="Create your account" text="Rent what you need, or earn from what you own.">
      <RegisterForm next={next} asOwner={params.as === "owner"} />
      {googleReady && (
        <>
          <Or />
          <GoogleButton next={next} />
          <p className="mt-2 text-center text-muted">Google accounts start as customers.</p>
        </>
      )}
      <p className="mt-6 text-center">
        Already have an account?{" "}
        <Link href={next === "/" ? "/login" : `/login?next=${encodeURIComponent(next)}`} className="inline-block py-2 font-semibold text-link underline">Login</Link>
      </p>
    </AuthPanel>
  );
}
