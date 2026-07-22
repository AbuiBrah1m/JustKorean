// Built With Love - AbuiBrahim
import type { Metadata } from "next";
import "@/styles/globals.css";
import { AppProviders } from "@/components/AppProviders";
export const metadata: Metadata = { title: "Sori — Korean immersion for Arabic speakers", description: "Speak Korean. Really." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body><AppProviders>{children}</AppProviders></body></html>;
}
