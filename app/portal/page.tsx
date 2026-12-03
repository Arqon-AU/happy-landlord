import type { Metadata } from "next";
import { Suspense } from "react";
import { PortalPage } from "@/src/features/auth/portal-page";

export const metadata: Metadata = { title: "Team portal | Happy Landlord" };

export default function Page() {
  return <Suspense fallback={<main className="p-8">Loading portal…</main>}><PortalPage /></Suspense>;
}
