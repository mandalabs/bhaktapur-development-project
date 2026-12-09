import type { Metadata } from "next";
import "./globals.css";
import { SiteProvider } from "@/lib/site";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: { default: "Every Brick Tells a Story | Bhaktapur Development Project", template: "%s | Bhaktapur Development Project" },
  description: "Bhaktapur Development Project: Then, Now and Next. An exhibition and archive of fifty years of Nepal–Germany cooperation in Bhaktapur.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Cormorant+Garamond:wght@400;500;600&family=DM+Mono:wght@400;500&family=Mukta:wght@400;600&display=swap"
        />
      </head>
      <body>
        <SiteProvider>
          <SiteShell>{children}</SiteShell>
        </SiteProvider>
      </body>
    </html>
  );
}
