import { Toast } from "@heroui/react";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { TabBar } from "@/components/layout/tab-bar";
import { MotionRoot } from "@/components/ui/motion";
import { getUser } from "@/lib/session";
import "./globals.css";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: "Jontropati | Rent equipment by the day, week or month", template: "%s | Jontropati" },
  description:
    "Rent construction, photography, farm and event equipment from local owners in Bangladesh. Choose your dates, see the full price and pay online.",
  applicationName: "Jontropati",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  appleWebApp: { capable: true, title: "Jontropati", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#122132" },
  ],
};

// Runs before the first paint, so the page never flashes in the wrong theme.
const themeScript = `try{var t=localStorage.getItem("theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;var r=document.documentElement;r.classList.toggle("dark",d);r.dataset.theme=d?"dark":"light"}catch(e){}`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const user = await getUser().catch(() => null);
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col pb-[calc(4.2rem+env(safe-area-inset-bottom))] lg:pb-0">
        <MotionRoot>{children}</MotionRoot>
        <TabBar role={user?.role} />
        <Toast.Provider placement="top" />
      </body>
    </html>
  );
}
