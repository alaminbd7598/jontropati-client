import { Welcome } from "@/components/auth/welcome";
import { requireUser } from "@/lib/session";
import { safePath } from "@/lib/validation";

/** Google sends people back here, so they see the same success message as a password login. */
export default async function WelcomePage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safePath((await searchParams).next);
  await requireUser(next);
  return <Welcome next={next} />;
}
