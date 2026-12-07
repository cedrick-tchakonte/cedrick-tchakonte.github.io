import Head from 'next/head'
import { SimpleLayout } from '@/components/SimpleLayout'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'
import { skills } from '@/content/skills'

export default function Skills() {
  const t = useT()

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Skills', fr: 'Compétences' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: `Skills and expertise of ${siteMetadata.author}`,
            fr: `Compétences et expertise de ${siteMetadata.author}`,
          })}
        />
      </Head>
      <SimpleLayout
        title={t({ en: 'Skills', fr: 'Compétences' })}
        intro={t({
          en: 'What I use regularly, grouped by area. The details of where I used them are on the experience and projects pages.',
          fr: "Ce que j'utilise régulièrement, regroupé par domaine. Le détail de où je m'en suis servi est sur les pages expérience et projets.",
        })}
      >
        <dl className="max-w-4xl">
          {skills.map((skillCategory) => (
            <div
              key={skillCategory.category.en}
              className="grid gap-2 border-t border-primaryText-300 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8 dark:border-primaryText-700"
            >
              <dt className="font-display font-semibold text-primaryText-900 dark:text-primaryText-50">
                {t(skillCategory.category)}
              </dt>
              <dd className="text-primaryText-700 dark:text-primaryText-300">
                {t(skillCategory.items).join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </SimpleLayout>
    </>
  )
}
