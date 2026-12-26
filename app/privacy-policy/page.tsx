import type { Metadata } from 'next'
import LegalPage from '@/components/legal/LegalPage'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { OG_IMAGES } from '@/lib/seo'

// Legal pages are fully static — prerendered at build time for SEO.
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for Home of Calculators. Learn how we protect your data, how Google ads use cookies, and your GDPR/CCPA rights.',
  keywords: [
    'homeofcalculators privacy policy',
    'calculator privacy',
    'GDPR',
    'CCPA',
    'data protection',
    'browser calculations privacy',
  ],
  openGraph: {

    images: OG_IMAGES,
    title: 'Privacy Policy | Home of Calculators',
    description: 'How Home of Calculators protects your data with browser-only calculations, and how advertising cookies work.',
    type: 'article',
    url: 'https://homeofcalculators.com/privacy-policy',
  },
  alternates: { canonical: 'https://homeofcalculators.com/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" role="main" aria-label="Privacy Policy" className="min-h-screen bg-white">
        <LegalPage
          title="Privacy Policy"
          subtitle="How Home of Calculators protects your data and respects your privacy."
          badge="Privacy"
          icon="shield"
          lastUpdated="December 27, 2026"
          contactEmail="support@homeofcalculators.com"
          intro="Our calculators run in your browser, and the values you type into them are not sent to our servers. Accounts, AI tools, the contact form and ads work differently. This Privacy Policy explains what is collected, why, who receives it, and your rights."
          sections={[
        {
          heading: 'Our Approach to Privacy',
          body: (
            <>
              <p>
                Our calculators run in your web browser. <strong>The numbers you type into them are not sent to our servers.</strong>
              </p>
              <p>
                Some features do need to send or store information: accounts, saved calculators, the AI tools, the contact form and advertising. This policy explains each one.
              </p>
            </>
          ),
        },
        {
          heading: 'What We Do Not Collect',
          body: (
            <>
              <ul>
                <li>The values you enter into our ready-made calculators, or their results</li>
                <li>Payment details (we have no paid features)</li>
                <li>Your password. Clerk, our sign-in provider, handles it</li>
              </ul>
              <p>
                Some calculators let you copy a share link. That link contains the values you entered, so they are part of the page address when someone opens it, where our hosting and advertising providers may see it. Do not share links containing values you want to keep private.
              </p>
            </>
          ),
        },
        {
          heading: 'What We Collect and Why',
          body: (
            <>
              <ul>
                <li><strong>Account details:</strong> If you sign up, Clerk stores your sign-in details, and we store your user ID and email address to run your account.</li>
                <li><strong>Saved calculators:</strong> If you save calculators while signed in, we store them in our database, including the description you gave the AI builder. Anyone with a saved calculator's embed link can view it. We count how often embeds are viewed. If you are not signed in, your calculators stay in your browser.</li>
                <li><strong>AI tools:</strong> When you use the chat assistant, AI Math Solver or AI Calculator Builder, your message, recent conversation, and any image or business details you add are sent to Cloudflare Workers AI to create a reply. Please do not include sensitive personal information.</li>
                <li><strong>Contact form:</strong> We receive your name, email address and message, delivered by FormSubmit. We use them to reply to you. If delivery fails, the message and your IP address may be kept in our server logs so we can recover it.</li>
                <li><strong>Error reports:</strong> Sentry receives technical details when something breaks, and for a sample of page visits. This can include the page address, browser details and IP address.</li>
                <li><strong>Server logs:</strong> Our hosting provider, Cloudflare, processes standard request data, such as IP address, page and time, to deliver the site and keep it secure.</li>
                <li><strong>Advertising data:</strong> Google collects data to show ads. See "Advertising" below.</li>
              </ul>
            </>
          ),
        },
        {
          heading: 'Cookies & Local Storage',
          body: (
            <>
              <p>
                Home of Calculators uses a minimal set of cookies and browser storage. For complete details, see our <a href="/cookies">Cookies Policy</a>. In summary:
              </p>
              <ul>
                <li><strong>Strictly necessary localStorage:</strong> Stores your calculators, drafts and recent AI questions on your device.</li>
                <li><strong>Sign-in cookies:</strong> Clerk uses these to keep you signed in.</li>
                <li><strong>Advertising cookies:</strong> Google and its partners may set cookies to show and measure ads. See "Advertising" below.</li>
              </ul>
            </>
          ),
        },
        {
          heading: 'Advertising',
          body: (
            <>
              <p>We use Google AdSense to show ads, which helps keep Home of Calculators free.</p>
              <ul>
                <li>Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this website or other websites.</li>
                <li>Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.</li>
                <li>To do this, Google and its partners may receive information such as your IP address, device and browser details, and the page you are viewing.</li>
                <li>You can opt out of personalized advertising in <a href="https://www.google.com/settings/ads">Google Ads Settings</a>, or opt out of some other vendors at <a href="https://www.aboutads.info/choices/">aboutads.info/choices</a>.</li>
                <li>Where the law requires it, you will be asked for consent before advertising cookies are used for personalized ads.</li>
              </ul>
              <p>
                Learn more about <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>. Calculators embedded on other websites do not load our ads.
              </p>
            </>
          ),
        },
        {
          heading: 'GDPR Rights (European Economic Area)',
          body: (
            <>
              <p>If you are in the EEA, UK, or Switzerland, you have the following rights under the General Data Protection Regulation:</p>
              <ul>
                <li><strong>Right of access:</strong> Request a copy of the personal data we hold about you</li>
                <li><strong>Right to rectification:</strong> Correct inaccurate personal data</li>
                <li><strong>Right to erasure ("right to be forgotten"):</strong> Request deletion of your data</li>
                <li><strong>Right to restrict processing:</strong> Limit how we use your data</li>
                <li><strong>Right to data portability:</strong> Receive your data in a machine-readable format</li>
                <li><strong>Right to object:</strong> Object to certain types of processing</li>
                <li><strong>Right to withdraw consent:</strong> Withdraw consent at any time where processing is based on consent</li>
                <li><strong>Right to lodge a complaint:</strong> Lodge a complaint with your local data protection authority</li>
              </ul>
              <p>
                For information Google collects through ads, use the choices described under "Advertising" above. For the limited data we hold ourselves (your account, saved calculators and contact messages), email <a href="mailto:support@homeofcalculators.com">support@homeofcalculators.com</a> and we will respond within 30 days.
              </p>
            </>
          ),
        },
        {
          heading: 'CCPA Rights (California)',
          body: (
            <>
              <p>If you are a California resident, the California Consumer Privacy Act (CCPA) gives you the right to:</p>
              <ul>
                <li>Know what personal information we collect, use, share, or sell</li>
                <li>Delete personal information we have collected</li>
                <li>Opt out of the sale or sharing of personal information. We do not sell data for money, but personalized advertising may count as "sharing" under California law. You can opt out using the links under "Advertising" above</li>
                <li>Non-discrimination for exercising your CCPA rights</li>
              </ul>
            </>
          ),
        },
        {
          heading: 'Children\'s Privacy (COPPA)',
          body: (
            <>
              <p>
                Home of Calculators is for a general audience and is not directed at children under 13. Our Terms require users to be at least 13, and we do not knowingly collect personal information from children under 13. If you believe a child has given us personal information, please contact us and we will delete it.
              </p>
            </>
          ),
        },
        {
          heading: 'Data Security',
          body: (
            <>
              <p>
                The site is served over HTTPS, and access to account data requires signing in. However, no system is 100% secure. If you discover a security vulnerability, please report it to <a href="mailto:support@homeofcalculators.com">support@homeofcalculators.com</a>.
              </p>
            </>
          ),
        },
        {
          heading: 'Third-Party Services We Use',
          body: (
            <>
              <p>Each of these services handles data under its own privacy policy:</p>
              <ul>
                <li><strong>Cloudflare:</strong> Hosting, security and the AI models behind our AI tools</li>
                <li><strong>Clerk:</strong> Sign-up and sign-in</li>
                <li><strong>CockroachDB Cloud:</strong> Database for accounts and saved calculators</li>
                <li><strong>Sentry:</strong> Error and performance reports</li>
                <li><strong>FormSubmit:</strong> Delivers contact form messages</li>
                <li><strong>Google AdSense:</strong> Shows ads and uses cookies, as described under "Advertising" above</li>
              </ul>
            </>
          ),
        },
        {
          heading: 'International Data Transfers',
          body: (
            <>
              <p>
                Home of Calculators is available worldwide. Our service providers, including Google, may process data in countries other than your own.
              </p>
            </>
          ),
        },
        {
          heading: 'Changes to This Policy',
          body: (
            <p>
              We may update this Privacy Policy from time to time. The "Last updated" date at the top of this page reflects when the most recent changes were made. Your continued use of Home of Calculators after changes take effect constitutes acceptance of the updated policy.
            </p>
          ),
        },
        {
          heading: 'Contact Our Privacy Team',
          body: (
            <p>
              For any privacy-related questions, data requests, or concerns, email <a href="mailto:support@homeofcalculators.com">support@homeofcalculators.com</a>. We respond to all legitimate requests within 30 days.
            </p>
          ),
        },
      ]}
    />
      </main>
      <Footer />
    </>
  )
}
