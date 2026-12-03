import type { Metadata } from "next";
import { AppProviders } from "@/src/components/layout/app-providers";
import "./globals.css";
import "@/src/features/legal/legal.css";

export const metadata: Metadata = {
  title: "Happy Landlord",
  description: "Happy Landlord web app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
