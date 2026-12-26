'use client'

import { usePathname } from 'next/navigation'
import { ADSENSE_CLIENT } from '@/lib/brand'

/**
 * Pages that must not load Google ads.
 *
 * /embed runs inside other people's websites, where our ads and Google's cookies
 * do not belong. The rest are account or admin screens with no content of their
 * own, and Google does not allow ads on those.
 */
const NO_ADS = ['/embed', '/admin', '/dashboard', '/account', '/library', '/sign-in', '/sign-up', '/forgot-password', '/sso-callback', '/hero-preview']

/** React moves this async script into <head>, including in the exported HTML. */
export default function AdSenseScript() {
  const pathname = usePathname() || '/'
  if (NO_ADS.some((path) => pathname === path || pathname.startsWith(`${path}/`))) return null

  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  )
}
