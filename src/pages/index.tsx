import Head from 'next/head'
import Image from 'next/image'
import { motion } from 'framer-motion'

import { Container } from '@/components/Container'
import LogoStrip from '@/components/LogoStrip'
import NowSection from '@/components/NowSection'
import CallToAction from '@/components/CallToAction'
import siteMetadata from '@/data/siteMetadata'
import { DocumentIcon, GitHubIcon, LinkedInIcon, MailIcon } from '@/components/SocialIcons'
import { useT } from '@/i18n'
import { fadeUp, stagger } from '@/lib/motion'
import avatarImage from '@/images/avatar.jpg'

const textLink =
  'inline-flex items-center gap-2 underline decoration-primaryText-300 underline-offset-4 hover:decoration-accent-500 dark:decoration-primaryText-600'

const iconClass = 'h-4 w-4 flex-none fill-current text-accent-700 dark:text-accent-300'

const Home = () => {
  const t = useT()

  return (
    <>
      <Head>
        <title>{t(siteMetadata.title)}</title>
        <meta name="description" content={t(siteMetadata.description)} />
      </Head>

      <Container className="pt-12 sm:pt-20">
        <motion.div
          className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-16"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <div>
            <motion.h1
              variants={fadeUp}
              className="font-display text-[3.25rem] font-extrabold leading-[0.92] tracking-[-0.035em] text-primaryText-900 sm:text-8xl dark:text-primaryText-50"
            >
              Cedrick
              <br />
              Tchakonte
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-xl text-xl leading-9 text-primaryText-700 dark:text-primaryText-300"
            >
              {t(siteMetadata.authorAbout)}
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl border-l-4 border-sun pl-4 font-display text-base text-primaryText-800 dark:text-primaryText-200"
            >
              {t({
                en: "I'm looking for a six-month end-of-studies internship from April 2027, in France or abroad.",
                fr: "Je cherche un stage de fin d'études de six mois à partir d'avril 2027, en France ou à l'étranger.",
              })}
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-display text-sm font-medium text-primaryText-700 dark:text-primaryText-300"
            >
              <a className={textLink} href={t(siteMetadata.cv)} target="_blank" rel="noopener">
                <DocumentIcon className={iconClass} />
                {t({ en: 'My CV (PDF)', fr: 'Mon CV (PDF)' })}
              </a>
              <a className={textLink} href={`mailto:${siteMetadata.email}`}>
                <MailIcon className={iconClass} />
                {siteMetadata.email}
              </a>
              <a className={textLink} href={siteMetadata.socials.linkedin}>
                <LinkedInIcon className={iconClass} />
                LinkedIn
              </a>
              <a className={textLink} href={siteMetadata.socials.github}>
                <GitHubIcon className={iconClass} />
                GitHub
              </a>
            </motion.p>
          </div>

          <motion.div variants={fadeUp} className="mx-auto w-full max-w-xs lg:mx-0 lg:max-w-none">
            <Image
              src={avatarImage}
              alt={t({ en: 'Portrait of Cedrick Tchakonte', fr: 'Portrait de Cedrick Tchakonte' })}
              sizes="(min-width: 1024px) 22rem, 20rem"
              priority
              className="aspect-[4/5] w-full rounded-sm object-cover"
            />
          </motion.div>
        </motion.div>
      </Container>

      <LogoStrip />
      <NowSection />
      <CallToAction />
    </>
  )
}

export default Home
