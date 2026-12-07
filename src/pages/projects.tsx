import Head from 'next/head'

import { Card } from '@/components/Card'
import { GitHubIcon } from '@/components/SocialIcons'
import { SimpleLayout } from '@/components/SimpleLayout'
import { projectsData } from '@/content/projects'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'

export default function Projects() {
  const t = useT()

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Projects', fr: 'Projets' })} - ${siteMetadata.author}`}</title>
        <meta
          name="description"
          content={t({
            en: 'Projects by Cedrick Tchakonte',
            fr: 'Projets de Cedrick Tchakonte',
          })}
        />
      </Head>
      <SimpleLayout
        title={t({ en: 'Projects', fr: 'Projets' })}
        intro={t({
          en: 'Course projects, team projects and things I built on the side. When the code is public, the title links to it.',
          fr: "Des projets de cours, des projets d'équipe et des choses faites à côté. Quand le code est public, le titre mène vers le dépôt.",
        })}
      >
        <ul
          role="list"
          className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2"
        >
          {projectsData.map((project) => (
            <li key={project.title.en} className="grid">
              <Card className="h-full">
                <Card.Title href={project.href}>{t(project.title)}</Card.Title>
                <Card.Meta className="mt-1">{t(project.category)}</Card.Meta>
                <Card.Description>{t(project.description)}</Card.Description>
                {project.href && (
                  <Card.Cta className="mt-4 inline-flex items-center gap-1.5">
                    <GitHubIcon aria-hidden="true" className="h-4 w-4 fill-current" />
                    {t({ en: 'Code on GitHub', fr: 'Code sur GitHub' })}
                  </Card.Cta>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </SimpleLayout>
    </>
  )
}
