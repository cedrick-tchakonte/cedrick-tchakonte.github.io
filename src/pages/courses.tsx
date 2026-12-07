import Head from 'next/head'

import { SimpleLayout } from '@/components/SimpleLayout'
import { SectionHeading } from '@/components/SectionHeading'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'
import { courseYears } from '@/content/courses'

export default function Courses() {
  const t = useT()

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Courses', fr: 'Cours' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: `Courses taken by ${siteMetadata.author} at ENSTA Paris and in IP Paris master's programs.`,
            fr: `Les cours suivis par ${siteMetadata.author} à l'ENSTA Paris et dans les masters de l'IP Paris.`,
          })}
        />
      </Head>
      <SimpleLayout
        title={t({ en: 'Courses', fr: 'Cours' })}
        intro={t({
          en: "The courses I'm taking this year and the ones from my previous year of study, grouped by area.",
          fr: "Les cours que je suis cette année et ceux de mon année d'études précédente, regroupés par domaine.",
        })}
      >
        <div className="space-y-20">
          {courseYears.map((year) => (
            <section key={year.year}>
              <SectionHeading title={year.year} subtitle={t(year.label)} />
              <dl className="mt-8 max-w-4xl">
                {year.groups.map((group) => (
                  <div
                    key={group.area.en}
                    className="grid gap-2 border-t border-primaryText-300 py-5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8 dark:border-primaryText-700"
                  >
                    <dt className="font-display font-semibold text-primaryText-900 dark:text-primaryText-50">
                      {t(group.area)}
                    </dt>
                    <dd>
                      <ul className="space-y-1 text-primaryText-700 dark:text-primaryText-300">
                        {group.courses.map((course) => (
                          <li key={course.en}>{t(course)}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </SimpleLayout>
    </>
  )
}
