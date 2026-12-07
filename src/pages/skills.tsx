import Head from 'next/head'
import { SimpleLayout } from '@/components/SimpleLayout'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'
import { skillIcons, skills } from '@/content/skills'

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
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {t(skillCategory.items).map((item) => {
                    const Icon = skillIcons[item]
                    return (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-primaryText-300 bg-white px-2.5 py-0.5 text-[0.95rem] text-primaryText-800 dark:border-primaryText-700 dark:bg-primaryText-900 dark:text-primaryText-200"
                      >
                        {Icon && (
                          <Icon
                            aria-hidden="true"
                            className="h-3.5 w-3.5 flex-none text-accent-700 dark:text-accent-300"
                          />
                        )}
                        {item}
                      </li>
                    )
                  })}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </SimpleLayout>
    </>
  )
}
