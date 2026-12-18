import { NuqsAdapter } from "nuqs/adapters/next/app";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { TRPCReactProvider } from "@/trpc/cliient";
import { Toaster } from "@/components/ui/sonner";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Multi-tenant Ecommerce",
  description: "Multi-tenant ecommerce application",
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
