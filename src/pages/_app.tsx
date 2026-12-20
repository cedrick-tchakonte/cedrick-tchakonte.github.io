import { useEffect, useRef } from 'react'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import { MotionConfig } from 'framer-motion'

import { Analytics } from '@/components/Analytics'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LanguageProvider, getLocaleFromPath, stripLocale } from '@/i18n'
import siteMetadata from '@/data/siteMetadata'

import '@/styles/tailwind.css'
import 'focus-visible'

function usePrevious<T>(value: T) {
  let ref = useRef<T>()

  useEffect(() => {
    ref.current = value
  }, [value])

  return ref.current
}

export default function App({ Component, pageProps, router }: AppProps) {
  let previousPathname = usePrevious(router.pathname)

  // Build per-locale alternate URLs for SEO (trailing slashes match the static export).
  const isErrorPage = router.pathname === '/404' || router.pathname === '/_error'
  const siteUrl = siteMetadata.siteUrl.replace(/\/$/, '')
  const pathname = stripLocale(router.pathname)
  const path = pathname === '/' ? '/' : `${pathname}/`
  const enUrl = `${siteUrl}${path}`
  const frUrl = `${siteUrl}/fr${path}`
  const isFrench = getLocaleFromPath(router.pathname) === 'fr'
  const canonical = isFrench ? frUrl : enUrl
  const ogImage = `${siteUrl}/images/og-image.jpg`

  return (
    <LanguageProvider>
      {!isErrorPage && (
        <Head>
          <link rel="canonical" href={canonical} />
          <link rel="alternate" hrefLang="en" href={enUrl} />
          <link rel="alternate" hrefLang="fr" href={frUrl} />
          <link rel="alternate" hrefLang="x-default" href={enUrl} />
          <meta key="og:type" property="og:type" content="website" />
          <meta key="og:site_name" property="og:site_name" content={siteMetadata.author} />
          <meta key="og:url" property="og:url" content={canonical} />
          <meta key="og:title" property="og:title" content={siteMetadata.author} />
          <meta
            key="og:description"
            property="og:description"
            content={siteMetadata.description[isFrench ? 'fr' : 'en']}
          />
          <meta key="og:image" property="og:image" content={ogImage} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:locale" content={isFrench ? 'fr_FR' : 'en_US'} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:image" content={ogImage} />
        </Head>
      )}
      <Analytics />
      {/* Every framer-motion animation honours the OS "reduce motion" setting. */}
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen w-full flex-col bg-primaryText-50 dark:bg-primaryText-950">
          <Header />

          <main className="flex-grow">
            <Component previousPathname={previousPathname} {...pageProps} />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LanguageProvider>
  )
}
