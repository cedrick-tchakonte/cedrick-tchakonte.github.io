import Head from 'next/head'
import { EntryCard } from '@/components/EntryCard'
import { SimpleLayout } from '@/components/SimpleLayout'
import { volunteerActivities } from '@/content/volunteer'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'

export default function Volunteer() {
  const t = useT()

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Volunteer Work', fr: 'Bénévolat' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: `Volunteer activities and community involvement of ${siteMetadata.author}`,
            fr: `Activités bénévoles et engagement associatif de ${siteMetadata.author}`,
          })}
        />
      </Head>
      <SimpleLayout
        title={t({
          en: 'Volunteering',
          fr: 'Engagement associatif',
        })}
        intro={t({
          en: "What I do at school and around it, outside of my studies.",
          fr: "Ce que je fais à l'école et autour, en dehors des cours.",
        })}
      >
        <ul role="list" className="space-y-12">
          {volunteerActivities.map((activity, index) => (
            <li key={index}>
              <EntryCard
                logo={activity.logo}
                logoAlt={activity.organization}
                title={t(activity.title)}
                organization={activity.organization}
                date={t(activity.date)}
                location={t(activity.location)}
                bullets={t(activity.description)}
                link={activity.link}
              />
            </li>
          ))}
        </ul>
      </SimpleLayout>
    </>
  )
}
