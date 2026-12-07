import Head from 'next/head'
import { SimpleLayout } from '@/components/SimpleLayout'
import BackgroundEducationCard from '@/components/BackgroundEducationCard'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'
import { educationBackground } from '@/content/education'

export default function Education() {
  const t = useT()

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Education', fr: 'Formation' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: `The academic background of ${siteMetadata.author}`,
            fr: `Le parcours académique de ${siteMetadata.author}`,
          })}
        />
      </Head>
      <SimpleLayout
        title={t({ en: 'Education', fr: 'Formation' })}
        intro={t({
          en: 'An engineering degree at ENSTA Paris, taken alongside graduate courses at IP Paris and in the MVA. Both end in December 2027.',
          fr: "Un diplôme d'ingénieur à l'ENSTA Paris, suivi en parallèle de cours de master à l'IP Paris et au MVA. Les deux se terminent en décembre 2027.",
        })}
      >
        <ul role="list" className="space-y-6">
          {educationBackground.map((education, index) => (
            <li key={index}>
              <BackgroundEducationCard
                education={{
                  degree: t(education.degree),
                  institution: t(education.institution),
                  logo: education.logo,
                  startDate: t(education.startDate),
                  endDate: t(education.endDate),
                  description: t(education.description),
                  highlights: t(education.highlights),
                }}
              />
            </li>
          ))}
        </ul>
      </SimpleLayout>
    </>
  )
}
