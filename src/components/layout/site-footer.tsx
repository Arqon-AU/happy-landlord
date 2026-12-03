import Link from "next/link";
import { BUSINESS_NAME, SUPPORT_EMAIL } from "@/src/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-background text-sm text-text-muted">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8">
        <p>© {BUSINESS_NAME}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-accent">{SUPPORT_EMAIL}</a>
          <Link href="/keymanager/terms" className="hover:text-accent">Key Manager terms</Link>
          <Link href="/privacy" className="hover:text-accent">Privacy policy</Link>
        </nav>
      </div>
    </footer>
  );
}
