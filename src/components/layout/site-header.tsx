import Image from "next/image";
import Link from "next/link";
import { BUSINESS_NAME } from "@/src/config/site";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2.5 font-semibold text-accent" aria-label="Happy Landlord home">
          <Image src="/brand/logo.svg" alt="" width={31} height={34} loading="eager" />
          <span>{BUSINESS_NAME}</span>
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-2 text-sm font-medium">
          <Link href="/keymanager" className="rounded-lg px-3 py-2 hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Key Manager</Link>
          <Link href="/portal/agent" className="rounded-lg px-3 py-2 hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Agent portal</Link>
          <Link href="/portal/admin" className="rounded-lg bg-accent px-4 py-2 text-text-inverse hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Admin portal</Link>
        </nav>
      </div>
    </header>
  );
}
