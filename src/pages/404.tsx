import Head from 'next/head'
import Link from 'next/link'

import { Container } from '@/components/Container'

const linkClass =
  'font-display font-medium text-accent-700 underline decoration-accent-500/40 underline-offset-4 hover:decoration-accent-500 dark:text-accent-300'

/** Shown by GitHub Pages for any unknown address, so it speaks both languages. */
export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page introuvable / Page not found</title>
        <meta name="robots" content="noindex" />
      </Head>
      <Container className="py-24 sm:py-32">
        <p className="font-display text-sm font-semibold text-accent-700 dark:text-accent-300">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl">
          Cette page n&apos;existe pas.
        </h1>
        <p className="mt-2 font-display text-2xl text-primaryText-500 sm:text-3xl">This page does not exist.</p>
        <p className="mt-8 max-w-xl text-lg text-primaryText-700 dark:text-primaryText-300">
          Le lien est peut-être ancien, ou l&apos;adresse contient une faute de frappe. The link may be
          out of date, or the address may contain a typo.
        </p>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/fr" className={linkClass}>
            Retour à l&apos;accueil
          </Link>
          <Link href="/" className={linkClass}>
            Back to the home page
          </Link>
        </p>
      </Container>
    </>
  )
}
