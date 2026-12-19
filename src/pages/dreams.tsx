import Head from 'next/head'
import Image from 'next/image'

import { SimpleLayout } from '@/components/SimpleLayout'
import { SectionHeading } from '@/components/SectionHeading'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'
import { goals, labs, vision } from '@/content/dreams'
import { logoToneClass } from '@/lib/logoTone'

export default function Dreams() {
  const t = useT()

  return (
    <>
      <Head>
        <title>{`${t({ en: "Where I'm headed", fr: 'Ce que je vise' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: `What ${siteMetadata.author} is aiming for after his engineering degree.`,
            fr: `Ce que vise ${siteMetadata.author} après son diplôme d'ingénieur.`,
          })}
        />
      </Head>
      <SimpleLayout title={t({ en: "Where I'm headed", fr: 'Ce que je vise' })} intro={t(vision[0])}>
        <p className="max-w-2xl text-lg leading-8 text-primaryText-700 dark:text-primaryText-300">
          {t(vision[1])}
        </p>

        <ol className="mt-12 max-w-3xl">
          {goals.map((goal, index) => (
            <li
              key={goal.title.en}
              className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-t border-primaryText-300 py-6 dark:border-primaryText-700"
            >
              <span className="font-display text-3xl font-bold leading-none text-accent-600 dark:text-accent-400">
                {index + 1}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-primaryText-900 dark:text-primaryText-50">
                  {t(goal.title)}
                </h3>
                <p className="mt-2 text-primaryText-700 dark:text-primaryText-300">{t(goal.description)}</p>
              </div>
            </li>
          ))}
        </ol>

        <SectionHeading
          title={t({ en: 'Teams whose work I follow', fr: 'Des équipes dont je suis le travail' })}
          subtitle={t({
            en: "Places where I'd like to work one day, for an internship, a PhD or later.",
            fr: "Des endroits où j'aimerais travailler un jour, en stage, en thèse ou plus tard.",
          })}
          className="mt-20"
        />
        <ul role="list" className="mt-8 grid max-w-4xl grid-cols-1 gap-x-10 sm:grid-cols-2">
          {labs.map((lab) => (
            <li
              key={lab.name}
              className="flex items-center justify-between gap-4 border-t border-primaryText-200 py-3 dark:border-primaryText-800"
            >
              <a
                href={lab.href}
                className="inline-flex items-center gap-3 font-display font-semibold text-primaryText-900 underline-offset-4 hover:underline hover:decoration-accent-500 dark:text-primaryText-50"
              >
                <span className="flex h-7 w-7 flex-none items-center justify-center">
                  <Image src={lab.logo} alt="" width={24} height={24} unoptimized className={`h-6 w-6 object-contain ${logoToneClass(lab.logo)}`} />
                </span>
                {lab.name}
              </a>
              <span className="text-right text-sm text-primaryText-500 dark:text-primaryText-400">
                {t(lab.focus)}
              </span>
            </li>
          ))}
        </ul>
      </SimpleLayout>
    </>
  )
}
