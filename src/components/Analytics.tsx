import { useEffect } from 'react'
import { useRouter } from 'next/router'
import Script from 'next/script'

import siteMetadata from '@/data/siteMetadata'

type GoatCounter = {
  count: (vars: { path: string; title?: string; event?: boolean }) => void
}

declare global {
  interface Window {
    goatcounter?: GoatCounter
  }
}

/** Name of the event a click on this link counts as, or null for links not tracked. */
function eventFor(link: HTMLAnchorElement): string | null {
  const href = link.getAttribute('href') ?? ''
  if (href.startsWith('mailto:')) return 'email'
  const url = new URL(link.href, window.location.href)
  if (/\.pdf$/i.test(url.pathname)) return `pdf${url.pathname}`
  if (url.host !== window.location.host) return `out/${url.host}${url.pathname.replace(/\/$/, '')}`
  return null
}

/**
 * Visit statistics with GoatCounter: no cookies and no personal data, so no
 * consent banner. Counts page views, including the client-side navigations of
 * Next.js, and clicks on PDFs (CV, reports), the e-mail address and outbound
 * links (GitHub, Kaggle, LinkedIn). Off when no site code is set, and
 * GoatCounter itself ignores visits from localhost.
 */
export function Analytics() {
  const code = siteMetadata.analytics.goatcounter
  const router = useRouter()

  useEffect(() => {
    if (!code) return

    const onRoute = (url: string) => window.goatcounter?.count({ path: url })
    const onClick = (event: MouseEvent) => {
      if (event.type === 'auxclick' && event.button !== 1) return
      const link = (event.target as Element | null)?.closest?.('a')
      if (!link || !window.goatcounter) return
      const name = eventFor(link)
      if (name) {
        window.goatcounter.count({
          path: name,
          title: link.textContent?.trim().slice(0, 100),
          event: true,
        })
      }
    }

    router.events.on('routeChangeComplete', onRoute)
    document.addEventListener('click', onClick, true)
    document.addEventListener('auxclick', onClick, true)
    return () => {
      router.events.off('routeChangeComplete', onRoute)
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('auxclick', onClick, true)
    }
  }, [code, router.events])

  if (!code) return null

  return (
    <Script
      data-goatcounter={`https://${code}.goatcounter.com/count`}
      src="https://gc.zgo.at/count.js"
      strategy="afterInteractive"
    />
  )
}
