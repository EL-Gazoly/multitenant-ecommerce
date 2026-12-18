import SignInView from "@/modules/auth/ui/views/sign-in-view";
import { caller } from "@/trpc/server";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { noIndex } from "@/lib/seo";
export const metadata: Metadata = { title: "Log in", robots: noIndex };
export const dynamic = 'force-dynamic'
export default async function SignInPage() {
  const session = await caller.auth.session();
  if (session?.user) {
    redirect("/");
  }
  return <SignInView />;
}
