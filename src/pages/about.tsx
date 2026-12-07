import Image from 'next/image'
import Head from 'next/head'

import { PageLayout } from '@/components/PageLayout'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'
import avatarImage from '@/images/avatar.jpg'

const linkClass =
  'underline decoration-primaryText-300 underline-offset-4 hover:decoration-accent-500 dark:decoration-primaryText-600'

const About = () => {
  const t = useT()
  const paragraphs = t(siteMetadata.authorAboutExtended).split('\n\n')

  return (
    <>
      <Head>
        <title>{`${t({ en: 'About', fr: 'À propos' })} - ${siteMetadata.author}`}</title>
        <meta name="description" content={t(siteMetadata.description)} />
      </Head>
      <PageLayout title={t({ en: 'About me', fr: 'À propos' })} subtitle={paragraphs[0]}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
          <div className="max-w-2xl space-y-6 text-lg leading-8 text-primaryText-700 dark:text-primaryText-300">
            {paragraphs.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <div className="max-w-xs lg:max-w-none">
            <Image
              src={avatarImage}
              alt={t({ en: 'Portrait of Cedrick Tchakonte', fr: 'Portrait de Cedrick Tchakonte' })}
              sizes="(min-width: 1024px) 24rem, 20rem"
              className="aspect-[4/5] w-full rounded-sm object-cover"
            />
            <ul className="mt-6 space-y-1 font-display text-sm text-primaryText-700 dark:text-primaryText-300">
              <li>
                <a className={linkClass} href={t(siteMetadata.cv)} target="_blank" rel="noopener">
                  {t({ en: 'My CV (PDF)', fr: 'Mon CV (PDF)' })}
                </a>
              </li>
              <li>
                <a className={linkClass} href={`mailto:${siteMetadata.email}`}>
                  {siteMetadata.email}
                </a>
              </li>
              <li>
                <a className={linkClass} href={siteMetadata.socials.linkedin}>
                  LinkedIn
                </a>
              </li>
              <li>
                <a className={linkClass} href={siteMetadata.socials.github}>
                  GitHub
                </a>
              </li>
              <li>
                <a className={linkClass} href={siteMetadata.socials.instagram}>
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </PageLayout>
    </>
  )
}

export default About
