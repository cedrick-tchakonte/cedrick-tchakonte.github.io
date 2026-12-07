import Head from 'next/head'
import { PageLayout } from '@/components/PageLayout'
import CertificationCard from '@/components/CertificationCard'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'
import { certifications } from '@/content/certifications'

export default function Certifications() {
  const t = useT()

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Certifications', fr: 'Certifications' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: `Certifications obtained by ${siteMetadata.author}`,
            fr: `Certifications obtenues par ${siteMetadata.author}`,
          })}
        />
      </Head>
      <PageLayout
        title={t({ en: 'Certifications', fr: 'Certifications' })}
        subtitle={t({
          en: 'Online courses I completed on top of school, mostly in deep learning and science communication, plus some cybersecurity and software development.',
          fr: "Des cours en ligne suivis en plus de l'école, surtout en deep learning et en communication scientifique, et un peu de cybersécurité et de développement logiciel.",
        })}
      >
        <ul
          role="list"
          className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2"
        >
          {certifications.map((certification, index) => (
            <li key={index} className="grid">
              <CertificationCard
                certification={{
                  ...certification,
                  name:
                    typeof certification.name === 'string'
                      ? certification.name
                      : t(certification.name),
                  date: t(certification.date),
                  description: t(certification.description),
                }}
              />
            </li>
          ))}
        </ul>
      </PageLayout>
    </>
  )
}
