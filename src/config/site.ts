import legalDocuments from "@/src/features/legal/legal-documents.json";

export const BUSINESS_NAME = "Happy Landlord";
export const SUPPORT_EMAIL = "info@happylandlord.com.au";
export const SITE_URL = "https://happylandlord.com.au";

// These values must match the HLApp signup trigger and published legal documents.
export const SIGNUP_LEGAL = {
  termsRevision: legalDocuments.documents.terms.revision,
  termsUrl: `${SITE_URL}${legalDocuments.documents.terms.path}`,
  privacyRevision: legalDocuments.documents.privacyPolicy.revision,
  privacyUrl: `${SITE_URL}${legalDocuments.documents.privacyPolicy.path}`,
  noticeRevision: "2026-11-07",
} as const;
