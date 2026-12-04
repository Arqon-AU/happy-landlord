import legalDocuments from "@/src/features/legal/legal-documents.json";

export const BUSINESS_NAME = "Happy Landlord";
export const SUPPORT_EMAIL = "info@happylandlord.com.au";
export const SITE_URL = "https://happylandlord.com.au";

export const SIGNUP_PRIVACY = {
  privacyRevision: legalDocuments.documents.privacyPolicy.revision,
  privacyUrl: `${SITE_URL}${legalDocuments.documents.privacyPolicy.path}`,
} as const;
