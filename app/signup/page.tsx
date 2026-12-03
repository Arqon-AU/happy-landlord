import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/src/features/auth/auth-form";
import { SiteHeader } from "@/src/components/layout/site-header";
import { SiteFooter } from "@/src/components/layout/site-footer";

export const metadata: Metadata = { title: "Request access | Happy Landlord" };

export default function Page() {
  return <div className="flex min-h-screen flex-col"><SiteHeader /><main className="flex flex-1 items-center justify-center px-5 py-16"><Suspense><AuthForm mode="signup" /></Suspense></main><SiteFooter /></div>;
}
