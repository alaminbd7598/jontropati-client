import "server-only";
import { getSessionCookie } from "better-auth/cookies";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getAuth } from "./auth";
import type { Role } from "./types";

export const getUser = cache(async () => {
  const requestHeaders = await headers();
  // Visitors have no session, so their pages never wait for the database.
  if (!getSessionCookie(new Headers(requestHeaders))) return null;
  const session = await (await getAuth()).api.getSession({ headers: requestHeaders });
  if (!session || session.user.blocked) return null;
  return { ...session.user, role: (session.user.role ?? "customer") as Role };
});

export type SessionUser = NonNullable<Awaited<ReturnType<typeof getUser>>>;

/** For private pages. Sends visitors to login and brings them back afterwards. */
export async function requireUser(returnTo: string, role?: Role): Promise<SessionUser> {
  const user = await getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(returnTo)}`);
  if (role && user.role !== role) redirect("/dashboard");
  return user;
}

export const getToken = cache(async (): Promise<string | null> => {
  try {
    return (await (await getAuth()).api.getToken({ headers: await headers() })).token;
  } catch {
    return null;
  }
});
