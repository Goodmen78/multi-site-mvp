import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getSiteConfig } from "@/config/sites";
import { getNavigation } from "@/lib/contentful";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Multi-Site MVP",
  description: "Single codebase, multiple deployments",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteId = process.env.SITE_ID!;

  // Get site configuration for theming
  const siteConfig = getSiteConfig(siteId);

  // Fetch navigation from Contentful
  const headerNav = await getNavigation(siteId, "header");
  const footerNav = await getNavigation(siteId, "footer");

  return (
    <html lang="en">
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
            :root {
              --color-primary: ${siteConfig.theme.colors.primary};
              --color-secondary: ${siteConfig.theme.colors.secondary};
            }
          `,
          }}
        />
      </head>
      <body className={inter.className}>
        <Navigation items={headerNav?.fields.menuItems || []} />
        <main className="min-h-screen">{children}</main>
        <Footer items={footerNav?.fields.menuItems || []} />
      </body>
    </html>
  );
}
