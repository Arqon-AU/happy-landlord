import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/src/components/layout/site-header";
import { SiteFooter } from "@/src/components/layout/site-footer";
import { SUPPORT_EMAIL } from "@/src/config/site";

export const metadata: Metadata = {
  title: "Key Manager | Happy Landlord",
  description: "Manage property keys, checkouts, returns, transfers, and handovers with Key Manager by Happy Landlord.",
};

const features = [
  ["Key Management", "Create and organise key sets for all your properties in one place."],
  ["Checkouts & Returns", "Track every key movement with timestamped checkout and return records."],
  ["Role-Based Access", "Admins and agents each see only what they need, keeping data secure."],
  ["Property Records", "Attach key sets to properties and keep your portfolio organised."],
  ["QR Code Scanning", "Scan key tag QR codes instantly to pull up records on the go."],
  ["Smart Notifications", "Get alerted about overdue keys, transfers and operational updates."],
] as const;

export default function KeyManagerPage() {
  return (
    <div className="keymanager-page flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="page-container page-container--wide grid items-center gap-10 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-info">Property key management, simplified</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-accent sm:text-5xl">The smarter way to manage <span className="text-info">property keys</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-text-muted">Key Manager by Happy Landlord gives property managers, landlords and agents one place to track keys, record checkouts, handle transfers and stay on top of every key movement — from any device, anywhere.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${SUPPORT_EMAIL}?subject=Key%20Manager`} className="rounded-xl bg-accent px-6 py-3 font-semibold text-text-inverse hover:bg-accent-dark">Ask about Key Manager</a>
              <Link href="/keymanager/terms" className="rounded-xl border border-border-strong bg-surface px-6 py-3 font-semibold text-accent hover:bg-accent-soft">Read the terms</Link>
            </div>
          </div>
          <Image src="/keymanager/hero.png" alt="Key Manager mobile app preview" width={1005} height={876} className="mx-auto h-auto w-full max-w-lg" preload />
        </section>
        <section className="border-t border-border bg-surface py-20">
          <div className="page-container page-container--wide">
            <p className="text-center text-sm font-bold uppercase tracking-widest text-info">Features</p>
            <h2 className="mt-3 text-center text-3xl font-bold tracking-tight text-accent">Everything you need to manage keys</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(([title, description], index) => (
                <div className="rounded-card border border-border bg-background p-7" key={title}>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-sm font-bold text-info">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 text-lg font-semibold text-accent">{title}</h3>
                  <p className="mt-2 leading-7 text-text-muted">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="border-t border-border bg-primary-soft py-20 text-center">
          <div className="page-container">
            <h2 className="text-3xl font-bold text-accent">Ready to get started?</h2>
            <p className="mt-3 text-lg text-text-muted">Get in touch to learn more about Key Manager.</p>
            <a href={`mailto:${SUPPORT_EMAIL}?subject=Key%20Manager`} className="mt-8 inline-flex rounded-xl bg-accent px-6 py-3 font-semibold text-text-inverse hover:bg-accent-dark">Contact Happy Landlord</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
