import type { Metadata } from "next";
import TermsAndConditions from "@/src/features/legal/terms";

export const metadata: Metadata = {
  title: "Key Manager Terms & Conditions | Happy Landlord",
  description: "Terms and conditions for Key Manager by Happy Landlord",
};

export default function Page() {
  return <TermsAndConditions />;
}
