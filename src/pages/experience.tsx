import Head from 'next/head'
import { EntryCard } from '@/components/EntryCard'
import { SimpleLayout } from '@/components/SimpleLayout'
import { experiences } from '@/content/experience'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'

export default function Experience() {
  const t = useT()

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Experience', fr: 'Expérience professionnelle' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: `Work experience of ${siteMetadata.author}`,
            fr: `Expérience professionnelle de ${siteMetadata.author}`,
          })}
        />
      </Head>
      <SimpleLayout
        title={t(siteMetadata.experience.title)}
        intro={t(siteMetadata.experience.intro)}
      >
        <ul role="list" className="space-y-12">
          {experiences.map((experience, index) => (
            <li key={index}>
              <EntryCard
                logo={experience.logo}
                logoAlt={t(experience.company)}
                title={t(experience.title)}
                organization={t(experience.company)}
                date={t(experience.date)}
                location={t(experience.location)}
                bullets={t(experience.description)}
                link={experience.link}
                report={
                  experience.report
                    ? {
                        url: experience.report,
                        label: t({ en: 'Internship report (PDF)', fr: 'Rapport de stage (PDF)' }),
                      }
                    : undefined
                }
              />
            </li>
          ))}
        </ul>
      </SimpleLayout>
    </>
  )
}
