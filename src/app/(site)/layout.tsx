import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getUser } from "@/lib/session";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const user = await getUser().catch(() => null);
  return (
    <>
      <Header user={user} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
