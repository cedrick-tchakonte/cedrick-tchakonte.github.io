import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'

/** Closing block of the home page: how to reach me. */
const CallToAction = () => {
  const t = useT()

  return (
    <section className="bg-accent-900 py-16 text-accent-50 sm:py-20 dark:bg-accent-950">
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {t({ en: 'Write to me', fr: "M'écrire" })}
          </h2>
          <p className="mt-4 text-lg leading-8 text-accent-100">
            {t({
              en: 'For an internship from April 2027, a PhD position, or just to talk about one of my projects. My email is',
              fr: "Pour un stage à partir d'avril 2027, une thèse, ou simplement pour parler de l'un de mes projets. Mon adresse est",
            })}{' '}
            <a
              href={`mailto:${siteMetadata.email}`}
              className="text-white underline decoration-sun decoration-2 underline-offset-4"
            >
              {siteMetadata.email}
            </a>
            .
          </p>
          <Button href="/contact" variant="sun" className="mt-8">
            {t({ en: 'Use the contact form', fr: 'Passer par le formulaire' })}
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default CallToAction
