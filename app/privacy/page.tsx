import type { Metadata } from "next";
import PrivacyPolicy from "@/src/features/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy | Happy Landlord",
  description: "Happy Landlord privacy policy",
};

export default function Page() {
  return <PrivacyPolicy />;
}
