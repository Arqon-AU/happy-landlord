import { SiteHeader as Header } from '@/src/components/layout/site-header'
import { SiteFooter as Footer } from '@/src/components/layout/site-footer'
import LegalDocumentMeta from './LegalDocumentMeta'
import { BUSINESS_NAME, SUPPORT_EMAIL } from '@/src/config/site'
import { LEGAL_DOCUMENTS } from './legalDocuments'

const DOCUMENT = LEGAL_DOCUMENTS.privacyPolicy

export default function PrivacyPolicy() {
  return (
    <div className="terms-page">
      <Header />
      <header className="terms-header">
        <div className="terms-header-inner page-container page-container--narrow">
          <h1 className="terms-title">{DOCUMENT.title}</h1>
          <LegalDocumentMeta document={DOCUMENT} />
          <p className="terms-meta">
            Contact:{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="terms-link">
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>
      </header>
      <main className="terms-body page-container">
        <nav className="terms-toc" aria-label="Table of contents">
          <p className="toc-heading">Contents</p>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="terms-link">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="terms-content">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="terms-section">
              <h2 className="terms-section-title">{s.title}</h2>
              {s.content}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  )
}

/* â”€â”€â”€ Section data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const sections = [
  {
    id: 'p1',
    title: '1. Overview',
    content: (
      <>
        <p>
          Happy Landlord respects your privacy and is committed to protecting your personal
          information.
        </p>
        <p>
          This Privacy Policy explains how we collect, use, store and protect information when
          you use Happy Landlord websites, portals, mobile applications and related services,
          including Key Manager.
        </p>
        <p>
          Our services support property teams and their authorised users. Key Manager helps
          them manage property keys, key sets, checkouts, returns, transfers, handovers and
          related operational records. The Happy Landlord website and portals also provide
          product information and account access.
        </p>
        <p className="terms-notice">
          By using a Happy Landlord service, creating an account, submitting a registration
          request or accessing an app or portal, you acknowledge that your information will be handled
          in accordance with this Privacy Policy.
        </p>
      </>
    ),
  },
  {
    id: 'p2',
    title: '2. Information We Collect',
    content: (
      <>
        <p>
          We may collect information that you provide directly, information created through
          your use of our websites, portals and apps, and limited technical information.
        </p>
        <p>This may include:</p>
        <ul>
          <li>name;</li>
          <li>email address;</li>
          <li>phone number, if provided;</li>
          <li>profile image, if provided;</li>
          <li>user role, such as admin or agent;</li>
          <li>account status, such as pending, approved, rejected or inactive;</li>
          <li>login and authentication information;</li>
          <li>organisation or business-related information;</li>
          <li>messages or enquiries you send to us;</li>
          <li>property records entered into the app;</li>
          <li>key, key set and key holder information;</li>
          <li>QR code scan activity;</li>
          <li>key checkout, return, transfer and handover records;</li>
          <li>due dates, overdue records and lost key records;</li>
          <li>notes or comments added by authorised users;</li>
          <li>push notification tokens;</li>
          <li>device and app information;</li>
          <li>browser and website usage information;</li>
          <li>app usage information, error logs and diagnostic information.</li>
        </ul>
        <p>
          We only collect information that is reasonably necessary to provide, operate, secure
          and improve our services.
        </p>
      </>
    ),
  },
  {
    id: 'p3',
    title: '3. How We Collect Information',
    content: (
      <>
        <p>We may collect information when:</p>
        <ul>
          <li>you submit a registration request;</li>
          <li>an administrator creates, reviews or approves your account;</li>
          <li>you log in or use a website, portal or app;</li>
          <li>you update your profile;</li>
          <li>you add, edit or view property records;</li>
          <li>you add, edit or view key and key set records;</li>
          <li>you scan a QR code;</li>
          <li>you check out, return or transfer a key set;</li>
          <li>you record a handover;</li>
          <li>you report a key as lost or overdue;</li>
          <li>you receive or interact with app notifications;</li>
          <li>you contact us for support.</li>
          <li>you contact us with a business or product enquiry.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'p4',
    title: '4. How We Use Information',
    content: (
      <>
        <p>We may use your information to:</p>
        <ul>
          <li>create and manage user accounts;</li>
          <li>review, approve, reject or deactivate registration requests;</li>
          <li>provide role-based access to app and portal features;</li>
          <li>manage property and key records;</li>
          <li>track key checkouts, returns, transfers and handovers;</li>
          <li>maintain an operational audit trail;</li>
          <li>display relevant records to authorised users;</li>
          <li>send operational notifications;</li>
          <li>manage due soon, overdue, returned, transferred or lost key alerts;</li>
          <li>maintain security and prevent misuse;</li>
          <li>troubleshoot bugs and technical issues;</li>
          <li>improve service functionality and user experience;</li>
          <li>respond to support requests;</li>
          <li>respond to business and product enquiries;</li>
          <li>comply with legal obligations.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </>
    ),
  },
  {
    id: 'p5',
    title: '5. Role-Based Access',
    content: (
      <>
        <p>
          Happy Landlord apps and portals use roles and permissions to control what users can access.
        </p>
        <p>
          Administrators may be able to view and manage user accounts, registration requests,
          property records, key set records, checkout history, return history, transfer history,
          handover records and related activity.
        </p>
        <p>
          Agents may be able to view and interact with assigned or available key set records,
          QR scan results, checkout information, return information and transfer information,
          depending on the permissions granted to them.
        </p>
        <p>Users must only access information they are authorised to view or manage.</p>
      </>
    ),
  },
  {
    id: 'p6',
    title: '6. Property, Key and Activity Records',
    content: (
      <>
        <p>
          Key Manager may store operational records relating to properties, keys, key sets,
          QR codes, key holders, checkouts, returns, transfers, handovers and related status
          changes.
        </p>
        <p>
          These records may include user names, timestamps, due dates, status updates and
          activity history.
        </p>
        <p>
          These records are used to help organisations manage key movements and maintain an
          audit trail.
        </p>
      </>
    ),
  },
  {
    id: 'p7',
    title: '7. Push Notifications',
    content: (
      <>
        <p>Key Manager may send push notifications related to:</p>
        <ul>
          <li>account registration or approval status;</li>
          <li>key checkout activity;</li>
          <li>key return activity;</li>
          <li>due soon reminders;</li>
          <li>overdue key alerts;</li>
          <li>lost key reports;</li>
          <li>recall requests;</li>
          <li>transfers;</li>
          <li>other operational updates.</li>
        </ul>
        <p>
          To send push notifications, we may collect and store a device push notification
          token.
        </p>
        <p>
          You can manage notification permissions through your device settings. Some
          operational updates may still be visible inside the app even if push notifications
          are disabled.
        </p>
      </>
    ),
  },
  {
    id: 'p8',
    title: '8. Photos and Images',
    content: (
      <>
        <p>
          If Key Manager allows users to upload profile images, key set photos or
          property-related images, those images may be stored and displayed to authorised
          users.
        </p>
        <p>
          You should not upload images that are unlawful, misleading, offensive or unrelated
          to legitimate app use.
        </p>
      </>
    ),
  },
  {
    id: 'p9',
    title: '9. QR Codes and Scanning',
    content: (
      <>
        <p>Key Manager may use QR codes to identify key sets.</p>
        <p>When a QR code is scanned, the app may record:</p>
        <ul>
          <li>the scanned key set;</li>
          <li>the user who scanned it;</li>
          <li>the date and time of the scan;</li>
          <li>the action taken after the scan.</li>
        </ul>
        <p>
          This helps maintain accurate operational records and key movement history.
        </p>
      </>
    ),
  },
  {
    id: 'p10',
    title: '10. Third-Party Service Providers',
    content: (
      <>
        <p>
          We may use trusted third-party service providers to help operate Happy Landlord services.
        </p>
        <p>These may include:</p>
        <ul>
          <li>Supabase for authentication, database, storage and backend services;</li>
          <li>website hosting providers for our public pages and portals;</li>
          <li>Expo or related services for mobile app functions and push notifications;</li>
          <li>Apple App Store and Google Play for app distribution;</li>
          <li>email, support, analytics or crash reporting tools, if used.</li>
        </ul>
        <p>
          These providers may process information on our behalf only as needed to provide
          their services.
        </p>
        <p>
          We take reasonable steps to use providers with appropriate security and privacy
          practices.
        </p>
      </>
    ),
  },
  {
    id: 'p11',
    title: '11. When We Share Information',
    content: (
      <>
        <p>We may share information:</p>
        <ul>
          <li>
            with authorised users in your organisation, based on their role and permissions;
          </li>
          <li>with service providers who help us operate our services;</li>
          <li>if required by law, regulation, court order or government authority;</li>
          <li>
            to protect the rights, safety, property or security of users, organisations or the
            public;
          </li>
          <li>
            in connection with a business transfer, merger, acquisition or restructuring;
          </li>
          <li>with your consent or at your direction.</li>
        </ul>
        <p>We do not sell your personal information to advertisers or data brokers.</p>
      </>
    ),
  },
  {
    id: 'p12',
    title: '12. Data Storage and Security',
    content: (
      <>
        <p>
          We take reasonable technical and organisational measures to protect information
          against unauthorised access, misuse, interference, loss, disclosure or alteration.
        </p>
        <p>
          These measures may include authentication controls, role-based permissions, database
          access controls, secure backend services and restricted administrator access.
        </p>
        <p>
          However, no app, database, network or system can be guaranteed to be completely
          secure.
        </p>
        <p>
          You are responsible for keeping your login details secure and notifying us if you
          suspect unauthorised access.
        </p>
      </>
    ),
  },
  {
    id: 'p13',
    title: '13. Data Retention',
    content: (
      <>
        <p>
          We retain personal information and operational records for as long as reasonably
          necessary to provide our services, maintain audit trails, comply with legal obligations,
          resolve disputes, support business operations and enforce our Terms &amp; Conditions.
        </p>
        <p>
          Some key movement records, checkout history, return history, transfer history and
          handover records may be retained even after a user account is deactivated, where
          necessary for audit, security or operational reasons.
        </p>
        <p>
          When information is no longer required, we may delete, anonymise or securely
          archive it.
        </p>
      </>
    ),
  },
  {
    id: 'p14',
    title: '14. Access, Correction and Deletion Requests',
    content: (
      <>
        <p>
          You may request access to, correction of or deletion of your personal information
          by contacting us.
        </p>
        <p>
          In some cases, we may need to retain certain information for legal, security, audit
          or legitimate business reasons.
        </p>
        <p>
          For example, we may retain key checkout, return, transfer and handover records where
          they form part of an operational audit trail.
        </p>
        <p>To make a request, contact us at:</p>
        <address className="terms-contact">
          <p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="terms-link">
              {SUPPORT_EMAIL}
            </a>
          </p>
        </address>
      </>
    ),
  },
  {
    id: 'p15',
    title: '15. Accuracy of Information',
    content: (
      <>
        <p>
          We rely on users and organisations to provide accurate and current information.
        </p>
        <p>
          If you believe information in a Happy Landlord service is incorrect, outdated or incomplete, you
          should contact your administrator or contact us.
        </p>
      </>
    ),
  },
  {
    id: 'p16',
    title: "16. Children's Privacy",
    content: (
      <>
        <p>
          Our apps and portals are intended for authorised adults and business users.
        </p>
        <p>Our services are not intended for children.</p>
        <p>We do not knowingly collect personal information from children.</p>
      </>
    ),
  },
  {
    id: 'p17',
    title: '17. Overseas Disclosure',
    content: (
      <>
        <p>
          Some of our service providers may store or process information outside Australia.
        </p>
        <p>
          By using Happy Landlord services, you acknowledge that your information may be processed in
          countries outside Australia where our service providers operate.
        </p>
        <p>
          Where this occurs, we take reasonable steps to ensure appropriate privacy and
          security protections are in place.
        </p>
      </>
    ),
  },
  {
    id: 'p18',
    title: '18. Your Responsibilities',
    content: (
      <>
        <p>You are responsible for:</p>
        <ul>
          <li>keeping your account secure;</li>
          <li>using our services only for authorised purposes;</li>
          <li>ensuring information you enter is accurate and lawful;</li>
          <li>
            not sharing confidential property, tenant, landlord or key information without
            permission;
          </li>
          <li>not misusing QR codes, key records or user data;</li>
          <li>not accessing information outside your authorised role.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'p19',
    title: '19. Changes to This Privacy Policy',
    content: (
      <>
        <p>We may update this Privacy Policy from time to time.</p>
        <p>
          When we make changes, we may update the effective date or notify users through the
          app, website or email.
        </p>
        <p>
          Your continued use of Happy Landlord services after this Privacy Policy is updated means you
          acknowledge the updated Privacy Policy.
        </p>
      </>
    ),
  },
  {
    id: 'p20',
    title: '20. Contact Us',
    content: (
      <>
        <p>
          For questions about this Privacy Policy or how your information is handled, contact
          us at:
        </p>
        <address className="terms-contact">
          <p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="terms-link">
              {SUPPORT_EMAIL}
            </a>
          </p>
          <p>{BUSINESS_NAME}</p>
          <p>Australia</p>
        </address>
      </>
    ),
  },
]

