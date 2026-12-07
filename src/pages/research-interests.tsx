import Head from 'next/head'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { researchInterests } from '@/content/researchInterests'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'

export default function ResearchInterests() {
  const t = useT()

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Research Interests', fr: 'Thèmes de recherche' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: 'Research interests of Cedrick Tchakonte',
            fr: 'Thèmes de recherche de Cedrick Tchakonte',
          })}
        />
      </Head>
      <SimpleLayout
        title={t({
          en: 'Research interests',
          fr: 'Thèmes de recherche',
        })}
        intro={t({
          en: 'The topics I would like to work on in research. Each one comes from something I have already done, noted under it.',
          fr: "Les sujets sur lesquels j'aimerais travailler en recherche. Chacun vient de quelque chose que j'ai déjà fait, indiqué en dessous.",
        })}
      >
        <ul
          role="list"
          className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2"
        >
          {researchInterests.map((interest) => (
            <li key={interest.title.en} className="grid">
              <Card className="h-full">
                <Card.Title>{t(interest.title)}</Card.Title>
                <Card.Description>{t(interest.description)}</Card.Description>
                <p className="mt-3 font-display text-sm text-primaryText-500 dark:text-primaryText-400">
                  {t(interest.basis)}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </SimpleLayout>
    </>
  )
}
