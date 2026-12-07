import Head from 'next/head'
import { SimpleLayout } from '@/components/SimpleLayout'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'
import { hobbies } from '@/content/hobbies'

export default function Hobbies() {
  const t = useT()

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Hobbies', fr: 'Loisirs' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: `Personal hobbies and interests of ${siteMetadata.author}`,
            fr: `Loisirs et centres d'intérêt de ${siteMetadata.author}`,
          })}
        />
      </Head>
      <SimpleLayout
        title={t({ en: 'Hobbies', fr: 'Loisirs' })}
        intro={t({
          en: 'What I do when I am not working.',
          fr: 'Ce que je fais quand je ne travaille pas.',
        })}
      >
        <dl className="max-w-3xl">
          {hobbies.map((hobby) => (
            <div
              key={hobby.name.en}
              className="grid gap-1 border-t border-primaryText-300 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8 dark:border-primaryText-700"
            >
              <dt className="font-display font-semibold text-primaryText-900 dark:text-primaryText-50">
                {t(hobby.name)}
              </dt>
              <dd className="text-primaryText-700 dark:text-primaryText-300">{t(hobby.description)}</dd>
            </div>
          ))}
        </dl>
      </SimpleLayout>
    </>
  )
}
