import { Container } from '@/components/Container'
import { LocaleLink } from '@/components/LocaleLink'
import { SectionHeading } from '@/components/SectionHeading'
import { useT } from '@/i18n'
import { now } from '@/content/now'

/** Home page: what I'm working on at the moment, as label / text rows. */
const NowSection = () => {
  const t = useT()

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading title={t({ en: 'Right now', fr: 'En ce moment' })} />
        <dl className="mt-10 max-w-4xl">
          {now.map((item) => (
            <div
              key={item.label.en}
              className="grid gap-2 border-t border-primaryText-300 py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8 dark:border-primaryText-700"
            >
              <dt className="font-display font-semibold text-primaryText-900 dark:text-primaryText-50">
                {t(item.label)}
              </dt>
              <dd className="max-w-2xl text-primaryText-700 dark:text-primaryText-300">{t(item.text)}</dd>
            </div>
          ))}
        </dl>
        <LocaleLink
          href="/experience"
          className="mt-4 inline-block font-display font-medium text-accent-700 underline decoration-accent-500/40 underline-offset-4 hover:decoration-accent-500 dark:text-accent-300"
        >
          {t({ en: 'Full experience, with dates', fr: 'Tout le parcours, avec les dates' })}
        </LocaleLink>
      </Container>
    </section>
  )
}

export default NowSection
