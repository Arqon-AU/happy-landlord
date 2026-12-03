import type { LegalDocument } from './legalDocuments'
import { formatLegalDate } from './legalDocuments'

type LegalDocumentMetaProps = {
  document: LegalDocument
}

export default function LegalDocumentMeta({ document }: LegalDocumentMetaProps) {
  return (
    <dl className="legal-meta" aria-label="Document information">
      <div className="legal-meta-item">
        <dt>Last updated</dt>
        <dd>
          <time dateTime={document.lastUpdated}>
            {formatLegalDate(document.lastUpdated)}
          </time>
        </dd>
      </div>
    </dl>
  )
}
