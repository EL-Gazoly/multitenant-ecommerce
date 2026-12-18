import { NuqsAdapter } from "nuqs/adapters/next/app";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { siteName, siteUrl } from "@/lib/seo";
import { TRPCReactProvider } from "@/trpc/cliient";
import { Toaster } from "@/components/ui/sonner";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const description =
  "funroad is a marketplace for digital goods. Buy templates, guides and tools from independent creators, or open your own store in minutes.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "funroad | Digital goods from independent creators", template: "%s | funroad" },
  description,
  applicationName: siteName,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName, title: "funroad | Digital goods from independent creators", description, locale: "en_US" },
  twitter: { card: "summary_large_image", title: "funroad | Digital goods from independent creators", description },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const proto = headerList.get("x-forwarded-proto") ?? "http";
  const trpcUrl = host ? `${proto}://${host}/api/trpc` : undefined;

  return (
    <html lang="en">
      <body className={`${dmSans.variable} antialiased`}>
        <TRPCReactProvider url={trpcUrl}>
          <NuqsAdapter>{children}</NuqsAdapter>
          <Toaster />
        </TRPCReactProvider>
      </body>
    </html>
  );
}
