import manifest from './legal-documents.json'

export type LegalDocument = {
  title: string
  path: string
  revision: string
  effectiveDate: string
  lastUpdated: string
}

export const LEGAL_DOCUMENTS = manifest.documents as Record<
  keyof typeof manifest.documents,
  LegalDocument
>

const legalDateFormatter = new Intl.DateTimeFormat('en-AU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatLegalDate(isoDate: string): string {
  return legalDateFormatter.format(new Date(`${isoDate}T00:00:00Z`))
}
