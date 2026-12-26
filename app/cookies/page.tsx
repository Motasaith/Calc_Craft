import type { Metadata } from 'next'
import LegalPage from '@/components/legal/LegalPage'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { OG_IMAGES } from '@/lib/seo'

// Legal pages are fully static — prerendered at build time for SEO.
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'Cookies Policy',
  description:
    'Cookies Policy for Home of Calculators. Learn how we use cookies and browser storage. Includes Google advertising cookies and how to opt out.',
  keywords: [
    'homeofcalculators cookies',
    'cookie policy',
    'browser storage',
    'localStorage',
    'GDPR cookies',
    'advertising cookies',
  ],
  openGraph: {

    images: OG_IMAGES,
    title: 'Cookies Policy | Home of Calculators',
    description: 'What we store in your browser, how Google advertising cookies work, and how to opt out.',
    type: 'article',
    url: 'https://homeofcalculators.com/cookies',
  },
  alternates: { canonical: 'https://homeofcalculators.com/cookies' },
}

export default function CookiesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" role="main" aria-label="Cookies Policy" className="min-h-screen bg-white">
        <LegalPage
          title="Cookies Policy"
          subtitle="What Home of Calculators and its advertising partner store in your browser."
          badge="Cookies"
          icon="cookie"
          lastUpdated="December 27, 2026"
          contactEmail="support@homeofcalculators.com"
          intro="Most websites bury their cookie usage in legal jargon. We won't. Here's what is stored on your device, why, and how to control it, in plain English."
          sections={[
        {
          heading: '1. What Are Cookies?',
          body: (
            <p>
              Cookies are small text files that websites ask your browser to store. They are sent back to the website on subsequent visits. Browsers also offer other local-storage mechanisms (like <code>localStorage</code> and <code>sessionStorage</code>) that serve a similar purpose. This policy covers all of these.
            </p>
          ),
        },
        {
          heading: '2. The Short Version',
          body: (
            <>
              <p>Home of Calculators uses cookies and browser storage for:</p>
              <ul>
                <li>Saving your custom-built calculators and builder drafts (so they don't disappear when you close the tab)</li>
                <li>Remembering your recent AI chat and solver questions on your device</li>
                <li>Keeping you signed in, if you have an account</li>
                <li>Showing and measuring ads through Google AdSense</li>
              </ul>
              <p>
                We do not send the values you type into our calculators to advertisers.
              </p>
            </>
          ),
        },
        {
          heading: '3. Detailed Cookie & Storage Inventory',
          body: (
            <>
              <p>These are the main entries:</p>
              <div className="overflow-x-auto -mx-2 my-4">
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-neutral-200">
                      <th className="text-left py-2 px-2 font-bold text-dark-800">Name</th>
                      <th className="text-left py-2 px-2 font-bold text-dark-800">Type</th>
                      <th className="text-left py-2 px-2 font-bold text-dark-800">Purpose</th>
                      <th className="text-left py-2 px-2 font-bold text-dark-800">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="text-dark-600">
                    <tr className="border-b border-neutral-100">
                      <td className="py-2 px-2 font-mono text-[11px]">calc_craft_builder_draft</td>
                      <td className="py-2 px-2">localStorage</td>
                      <td className="py-2 px-2">Auto-saves your in-progress calculator while you build it</td>
                      <td className="py-2 px-2 whitespace-nowrap">Until you save or clear it</td>
                    </tr>
                    <tr className="border-b border-neutral-100">
                      <td className="py-2 px-2 font-mono text-[11px]">hoc-local-calculators-v1</td>
                      <td className="py-2 px-2">localStorage</td>
                      <td className="py-2 px-2">Stores calculators you've built and saved to your library</td>
                      <td className="py-2 px-2 whitespace-nowrap">Until you clear it</td>
                    </tr>
                    <tr className="border-b border-neutral-100">
                      <td className="py-2 px-2 font-mono text-[11px]">Google advertising cookies</td>
                      <td className="py-2 px-2">Cookie (third party)</td>
                      <td className="py-2 px-2">Set by Google and its partners to show, limit and measure ads</td>
                      <td className="py-2 px-2">Set by Google</td>
                    </tr>
                    <tr className="border-b border-neutral-100">
                      <td className="py-2 px-2 font-mono text-[11px]">Sign-in cookies (Clerk)</td>
                      <td className="py-2 px-2">Cookie</td>
                      <td className="py-2 px-2">Keep you signed in and protect sign-up from bots</td>
                      <td className="py-2 px-2">Set by Clerk</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-2 font-mono text-[11px]">AI tool and chat history</td>
                      <td className="py-2 px-2">localStorage</td>
                      <td className="py-2 px-2">Remembers your recent chat, solver question or image, and AI builder draft on this device</td>
                      <td className="py-2 px-2 whitespace-nowrap">Until you clear it</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          ),
        },
        {
          heading: '4. Advertising Cookies',
          body: (
            <>
              <p>
                We show ads through Google AdSense to help keep the site free. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this website or other websites. These cookies enable Google and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.
              </p>
              <p>
                You can opt out of personalized advertising in <a href="https://www.google.com/settings/ads">Google Ads Settings</a>, or opt out of some other vendors at <a href="https://www.aboutads.info/choices/">aboutads.info/choices</a>.
              </p>
            </>
          ),
        },
        {
          heading: '5. Third-Party Services That May Set Cookies',
          body: (
            <>
              <p>As well as Google's advertising cookies, these services may set their own cookies when you interact with them:</p>
              <ul>
                <li>
                  <strong>Embedded YouTube/Vimeo videos</strong> (if present on blog posts or tutorials): Sets cookies when you play the video. We always try to use privacy-enhanced embeds where available.
                </li>
              </ul>
            </>
          ),
        },
        {
          heading: '6. How to Control Cookies',
          body: (
            <>
              <p>You have full control over cookies and browser storage. Here are your options:</p>
              <ul>
                <li>
                  <strong>Browser settings:</strong> All modern browsers let you view, block, or delete cookies and clear localStorage. Look under Settings → Privacy or Settings → Site Data.
                </li>
                <li>
                  <strong>Private/Incognito mode:</strong> Cookies and storage set during a private browsing session are automatically deleted when you close the window.
                </li>
                <li>
                  <strong>Per-site controls:</strong> Most browsers let you block specific sites from setting cookies while allowing others. You can use this to block third-party services on homeofcalculators.com while still using our core functionality.
                </li>
              </ul>
              <p>
                <strong>Note:</strong> If you block the storage entries that Home of Calculators uses for app functionality, your custom calculators and builder drafts will not be saved. The site will still work; you just won't have persistence.
              </p>
            </>
          ),
        },
        {
          heading: '7. GDPR, ePrivacy & CCPA Compliance',
          body: (
            <>
              <p>
                Under the GDPR and ePrivacy Directive, cookies and similar tracking technologies require informed consent <strong>unless they are strictly necessary</strong> to provide a service the user has explicitly requested.
              </p>
              <p>
                Our position is that our own storage (your calculators, drafts, recent AI questions and sign-in) is <strong>strictly necessary</strong> for features you choose to use.
              </p>
              <p>
                Advertising cookies are not strictly necessary. Where the law requires consent, including in the EEA, the UK and Switzerland, you will be asked for it before they are used for personalized ads.
              </p>
            </>
          ),
        },
        {
          heading: '8. Changes to This Policy',
          body: (
            <p>
              We may update this Cookies Policy from time to time. Any changes will be reflected in the "Last updated" date at the top of this page. Material changes will be announced with a banner on the Site.
            </p>
          ),
        },
        {
          heading: '9. Contact',
          body: (
            <p>
              Questions about cookies or storage? Email <a href="mailto:support@homeofcalculators.com">support@homeofcalculators.com</a>.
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
