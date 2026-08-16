import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "KeiWay | Know the road before you import", template: "%s | KeiWay" },
  description: "A compliance-first planning workspace for buying, importing, and registering Japanese kei trucks in the United States.",
  metadataBase: getSiteUrl(),
  openGraph: {
    type: "website",
    title: "KeiWay | Know the road before you import",
    description: "State-aware kei truck import planning, cost scenarios, and transparent next steps.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
