/* eslint-disable react/no-unescaped-entities -- preserve the published legal wording */
import { SiteHeader as Header } from '@/src/components/layout/site-header'
import { SiteFooter as Footer } from '@/src/components/layout/site-footer'
import LegalDocumentMeta from './LegalDocumentMeta'
import { BUSINESS_NAME, SUPPORT_EMAIL } from '@/src/config/site'
import { LEGAL_DOCUMENTS } from './legalDocuments'

const DOCUMENT = LEGAL_DOCUMENTS.terms
export default function TermsAndConditions() {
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
/* ─── Section data ─────────────────────────────────────────────────────────── */
const sections = [
  {
    id: 's1',
    title: '1. About Key Manager',
    content: (
      <>
        <p>
          Key Manager is a mobile application by Happy Landlord designed to help property managers,
          landlords, administrators and authorised agents manage property keys, key sets,
          checkouts, returns, transfers, handovers and related activity records.
        </p>
        <p>
          These Terms &amp; Conditions govern your use of the Key Manager mobile
          application, website, services and related features.
        </p>
        <p>
          By creating an account, submitting a registration request, accessing the app or
          using any part of Key Manager, you agree to these Terms.
        </p>
        <p className="terms-notice">
          If you do not agree with these Terms, you must not use the app.
        </p>
      </>
    ),
  },
  {
    id: 's2',
    title: '2. Eligibility and Authorised Use',
    content: (
      <>
        <p>
          You may only use Key Manager if you are authorised by your organisation,
          employer, landlord, property manager or relevant administrator.
        </p>
        <p>
          You must not use the app to access, manage, scan, check out, transfer or record
          keys unless you have permission to do so.
        </p>
        <p>
          We may approve, reject, suspend or deactivate user accounts at our discretion,
          including where we believe there has been misuse, unauthorised access, incorrect
          information or breach of these Terms.
        </p>
      </>
    ),
  },
  {
    id: 's3',
    title: '3. User Accounts',
    content: (
      <>
        <p>
          To use certain features, you may need to create an account or submit a
          registration request.
        </p>
        <p>You agree that the information you provide is accurate, current and complete.</p>
        <p>
          You are responsible for keeping your login details secure. You must not share your
          account with another person or allow another person to use your account.
        </p>
        <p>You are responsible for all activity performed through your account.</p>
        <p>
          If you believe your account has been accessed without permission, you must contact
          us as soon as possible.
        </p>
      </>
    ),
  },
  {
    id: 's4',
    title: '4. Roles and Permissions',
    content: (
      <>
        <p>
          Key Manager may include different user roles, such as administrators and
          agents.
        </p>
        <p>Available features may depend on your role, account status and permissions.</p>
        <p>
          Administrators may have access to property records, key sets, user approval
          workflows, checkout records, return records and related operational information.
        </p>
        <p>
          Agents may have access to features such as scanning QR codes, viewing assigned
          key set information, checking out keys, returning keys or transferring keys,
          depending on permissions granted.
        </p>
        <p>
          You must only use the features made available to you for legitimate operational
          purposes.
        </p>
      </>
    ),
  },
  {
    id: 's5',
    title: '5. Key and Property Information',
    content: (
      <>
        <p>
          The app allows authorised users to create, view, update or manage information
          related to properties, keys, key sets, key holders, checkouts, returns, transfers
          and handovers.
        </p>
        <p>
          You are responsible for ensuring that any information entered into the app is
          accurate, complete and lawful.
        </p>
        <p>
          Key Manager is a record-keeping and workflow management tool. It does not
          physically secure keys, prevent loss, prevent theft, verify physical possession of
          keys outside recorded actions or replace your organisation's own security
          procedures.
        </p>
        <p>
          You should always follow your organisation's internal policies for key handling,
          access control and property security.
        </p>
      </>
    ),
  },
  {
    id: 's6',
    title: '6. QR Codes and Key Tags',
    content: (
      <>
        <p>
          Key Manager may use QR codes or other identifiers to help identify and manage
          key sets.
        </p>
        <p>
          You must not copy, tamper with, misuse, share or attempt to manipulate QR codes,
          key tags or app-generated identifiers.
        </p>
        <p>
          Scanning a QR code or interacting with a key record must only be done for
          authorised operational purposes.
        </p>
        <p>
          If a QR code, key tag or key set is lost, damaged, compromised or suspected of
          being misused, you must report it to your administrator or relevant responsible
          person immediately.
        </p>
      </>
    ),
  },
  {
    id: 's7',
    title: '7. Checkouts, Returns and Transfers',
    content: (
      <>
        <p>
          When you check out, return, transfer or mark a key set in the app, you are
          creating an operational record.
        </p>
        <p>You agree to record key movements honestly and accurately.</p>
        <p>
          You must not falsely mark keys as returned, checked out, transferred, lost or
          handed over.
        </p>
        <p>
          If there is a mistake in a key record, you should notify an administrator as soon
          as possible.
        </p>
      </>
    ),
  },
  {
    id: 's8',
    title: '8. Notifications',
    content: (
      <>
        <p>
          Key Manager may send notifications related to account status, key checkouts,
          due dates, overdue keys, returns, transfers, recalls, lost keys or other
          operational updates.
        </p>
        <p>Notifications are provided for convenience only.</p>
        <p>
          You remain responsible for checking the app and following your organisation's
          procedures, even if a notification is delayed, not delivered or disabled.
        </p>
      </>
    ),
  },
  {
    id: 's9',
    title: '9. Acceptable Use',
    content: (
      <>
        <p>You must not:</p>
        <ul>
          <li>use the app for any unlawful, fraudulent or unauthorised purpose;</li>
          <li>access or attempt to access information you are not authorised to view;</li>
          <li>interfere with the operation, security or performance of the app;</li>
          <li>reverse engineer, copy, modify or misuse any part of the app;</li>
          <li>upload false, misleading, offensive or unlawful information;</li>
          <li>share login credentials or access with unauthorised people;</li>
          <li>misuse QR codes, key records or property information;</li>
          <li>attempt to bypass role permissions or account restrictions;</li>
          <li>
            use the app in a way that could harm another person, property owner, landlord,
            tenant, agent, administrator or organisation.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 's10',
    title: '10. Availability and Changes to the App',
    content: (
      <>
        <p>
          We aim to provide a reliable service, but we do not guarantee that the app will
          always be available, uninterrupted, secure or error-free.
        </p>
        <p>
          We may update, modify, suspend, restrict or discontinue any part of the app at
          any time.
        </p>
        <p>
          We may release updates to improve security, functionality, performance or user
          experience.
        </p>
        <p>Some features may change over time.</p>
      </>
    ),
  },
  {
    id: 's11',
    title: '11. Data and Privacy',
    content: (
      <>
        <p>Your use of Key Manager is also governed by our Privacy Policy.</p>
        <p>
          The Privacy Policy explains how we collect, use, store and protect personal
          information and operational data.
        </p>
        <p>
          By using Key Manager, you acknowledge that your information will be handled in
          accordance with our Privacy Policy.
        </p>
      </>
    ),
  },
  {
    id: 's12',
    title: '12. Third-Party Services',
    content: (
      <>
        <p>
          Key Manager may rely on third-party services for hosting, authentication,
          database storage, push notifications, app distribution, analytics, maps, email or
          other technical functions.
        </p>
        <p>
          We are not responsible for outages, errors, data loss, delays or issues caused by
          third-party services, except where required by law.
        </p>
        <p>
          Your use of third-party services may also be subject to their own terms and
          policies.
        </p>
      </>
    ),
  },
  {
    id: 's13',
    title: '13. Intellectual Property',
    content: (
      <>
        <p>
          All rights, title and interest in the Key Manager app, branding, design,
          software, workflows, interface, text, graphics and related materials are owned by
          us or licensed to us.
        </p>
        <p>
          You are granted a limited, non-exclusive, non-transferable right to use the app
          for authorised purposes.
        </p>
        <p>
          You must not copy, reproduce, distribute, modify, sell, lease, sublicense or
          exploit any part of the app without written permission.
        </p>
      </>
    ),
  },
  {
    id: 's14',
    title: '14. User Content and Records',
    content: (
      <>
        <p>
          You or your organisation may enter information into the app, including property
          details, key details, notes, checkout records, handover records, user details or
          other operational information.
        </p>
        <p>
          You are responsible for ensuring that you have the right to enter and use that
          information.
        </p>
        <p>
          You grant us permission to host, process and display that information as
          reasonably necessary to provide the app and related services.
        </p>
        <p>
          We do not claim ownership of your organisation's property records or operational
          data.
        </p>
      </>
    ),
  },
  {
    id: 's15',
    title: '15. Account Suspension or Termination',
    content: (
      <>
        <p>We may suspend, restrict or deactivate your account if:</p>
        <ul>
          <li>you breach these Terms;</li>
          <li>your organisation requests removal or restriction;</li>
          <li>your account is no longer approved;</li>
          <li>we suspect misuse, fraud or unauthorised access;</li>
          <li>continued access may create security, legal or operational risk;</li>
          <li>we are required to do so by law.</li>
        </ul>
        <p>You may stop using the app at any time.</p>
      </>
    ),
  },
  {
    id: 's16',
    title: '16. Disclaimers',
    content: (
      <>
        <p>Key Manager is provided on an "as is" and "as available" basis.</p>
        <p>To the maximum extent permitted by law, we do not guarantee that:</p>
        <ul>
          <li>the app will be uninterrupted or error-free;</li>
          <li>all records will always be accurate if users enter incorrect information;</li>
          <li>notifications will always be delivered on time;</li>
          <li>
            the app will prevent loss, theft, misuse or unauthorised access to physical
            keys;
          </li>
          <li>the app will meet every operational requirement of your organisation.</li>
        </ul>
        <p>
          You are responsible for maintaining appropriate physical security, internal
          policies, staff training and backup procedures.
        </p>
      </>
    ),
  },
  {
    id: 's17',
    title: '17. Limitation of Liability',
    content: (
      <>
        <p>
          To the maximum extent permitted by law, we are not liable for any indirect,
          incidental, special, consequential or economic loss, including loss of profits,
          business interruption, loss of data, loss of goodwill, loss of opportunity,
          property-related loss, key loss, unauthorised access, tenant disputes, landlord
          disputes or operational errors arising from use of the app.
        </p>
        <p>
          Where liability cannot be excluded by law, our liability is limited to the
          maximum extent permitted by law.
        </p>
        <p>
          Nothing in these Terms excludes, restricts or modifies any consumer guarantees,
          rights or remedies that cannot be excluded under applicable law.
        </p>
      </>
    ),
  },
  {
    id: 's18',
    title: '18. Indemnity',
    content: (
      <>
        <p>
          You agree to indemnify us against any loss, claim, damage, liability, cost or
          expense arising from:
        </p>
        <ul>
          <li>your misuse of the app;</li>
          <li>your breach of these Terms;</li>
          <li>unauthorised use of your account;</li>
          <li>inaccurate or unlawful information entered by you;</li>
          <li>misuse of key records, QR codes or property information;</li>
          <li>your failure to follow your organisation's procedures or applicable laws.</li>
        </ul>
      </>
    ),
  },
  {
    id: 's19',
    title: '19. Updates to These Terms',
    content: (
      <>
        <p>We may update these Terms from time to time.</p>
        <p>
          When we make changes, we may update the effective date or notify users through
          the app, website or email.
        </p>
        <p>
          Your continued use of the app after the Terms are updated means you accept the
          updated Terms.
        </p>
      </>
    ),
  },
  {
    id: 's20',
    title: '20. Governing Law',
    content: (
      <>
        <p>
          These Terms are governed by the laws of New South Wales, Australia, unless
          another jurisdiction is required by applicable law.
        </p>
        <p>
          You agree that disputes relating to these Terms or the app will be dealt with by
          the courts of New South Wales, Australia, unless otherwise required by law.
        </p>
      </>
    ),
  },
  {
    id: 's21',
    title: '21. Contact Us',
    content: (
      <>
        <p>For questions about these Terms, contact us at:</p>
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
