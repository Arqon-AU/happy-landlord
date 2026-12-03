import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/src/components/layout/site-header";
import { SiteFooter } from "@/src/components/layout/site-footer";
import { SUPPORT_EMAIL } from "@/src/config/site";

export const metadata: Metadata = {
  title: "Happy Landlord | Tools for property teams",
  description: "Explore Happy Landlord tools for property teams, including Key Manager and secure agent and admin portals.",
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-info">Happy Landlord</p>
            <h1 className="max-w-xl text-5xl font-semibold leading-tight tracking-tight text-accent sm:text-6xl">Property work, made clearer.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-text-muted">Tools for the people who keep properties running. Explore Key Manager, and access the secure portals for your team.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/keymanager" className="rounded-xl bg-primary px-6 py-3 font-semibold text-primary-text transition hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Explore Key Manager</Link>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="rounded-xl border border-border-strong bg-surface px-6 py-3 font-semibold text-accent transition hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Talk to us</a>
            </div>
          </div>
          <div className="rounded-card border border-border bg-primary-soft p-6 sm:p-10">
            <Image src="/keymanager/hero.png" alt="Key Manager app preview" width={1005} height={876} className="mx-auto h-auto w-full max-w-xl" preload />
          </div>
        </section>
        <section className="border-t border-border bg-surface py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-info">Our products</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-accent">Built for property operations</h2>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              <Link href="/keymanager" className="rounded-card border border-border p-7 transition hover:border-primary-dark hover:shadow-md"><span className="text-sm font-semibold text-info">01 / Product</span><h3 className="mt-4 text-xl font-semibold">Key Manager</h3><p className="mt-3 leading-7 text-text-muted">Organise property keys, record checkouts and returns, and follow key movements.</p><span className="mt-6 inline-block font-semibold text-accent">Explore the app →</span></Link>
              <Link href="/portal/agent" className="rounded-card border border-border p-7 transition hover:border-primary-dark hover:shadow-md"><span className="text-sm font-semibold text-info">02 / Access</span><h3 className="mt-4 text-xl font-semibold">Sales agent portal</h3><p className="mt-3 leading-7 text-text-muted">A secure entry point for authorised agents.</p><span className="mt-6 inline-block font-semibold text-accent">Agent sign in →</span></Link>
              <Link href="/portal/admin" className="rounded-card border border-border p-7 transition hover:border-primary-dark hover:shadow-md"><span className="text-sm font-semibold text-info">03 / Access</span><h3 className="mt-4 text-xl font-semibold">Admin portal</h3><p className="mt-3 leading-7 text-text-muted">A separate entry point for approved administrators.</p><span className="mt-6 inline-block font-semibold text-accent">Admin sign in →</span></Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
