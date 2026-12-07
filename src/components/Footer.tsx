import { Container } from '@/components/Container'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'

const linkClass =
  'underline decoration-primaryText-300 underline-offset-4 hover:decoration-accent-500 dark:decoration-primaryText-700'

export function Footer() {
  const t = useT()

  return (
    <footer className="border-t border-primaryText-200 dark:border-primaryText-800">
      <Container>
        <div className="flex flex-col gap-3 py-10 font-display text-sm text-primaryText-600 sm:flex-row sm:items-center sm:justify-between dark:text-primaryText-400">
          <p>
            {t({ en: 'Written and built by', fr: 'Écrit et construit par' })} {siteMetadata.author},{' '}
            {new Date().getFullYear()}.
          </p>
          <p className="flex flex-wrap gap-x-5">
            <a className={linkClass} href={`mailto:${siteMetadata.email}`}>
              {siteMetadata.email}
            </a>
            <a className={linkClass} href={siteMetadata.socials.linkedin}>
              LinkedIn
            </a>
            <a className={linkClass} href={siteMetadata.socials.github}>
              GitHub
            </a>
          </p>
        </div>
      </Container>
    </footer>
  )
}
