import Head from 'next/head'

import { Card } from '@/components/Card'
import { SectionHeading } from '@/components/SectionHeading'
import { SimpleLayout } from '@/components/SimpleLayout'
import { IoDocumentTextOutline, IoLibraryOutline } from 'react-icons/io5'
import { SiKaggle } from 'react-icons/si'

import { GitHubIcon } from '@/components/SocialIcons'
import { projectGroups } from '@/content/projects'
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
          en: 'Course projects, team projects and things I built on my own, grouped by theme. When the code is public, on GitHub or Kaggle, the title links to it. My internship work is on the experience page.',
          fr: "Des projets de cours, des projets d'équipe et des choses faites de mon côté, regroupés par thème. Quand le code est public, sur GitHub ou Kaggle, le titre y mène. Le travail fait en stage est sur la page expérience.",
        })}
      >
        <div className="space-y-20">
          {projectGroups.map((group) => (
            <section key={group.name.en}>
              <SectionHeading title={t(group.name)} />
              <ul role="list" className="mt-8 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
                {group.projects.map((project) => (
                  <li key={project.title.en} className="grid">
                    <Card className="h-full">
                      <Card.Title href={project.href ?? project.notebook}>{t(project.title)}</Card.Title>
                      {project.context && <Card.Meta className="mt-1">{t(project.context)}</Card.Meta>}
                      <Card.Description>{t(project.description)}</Card.Description>
                      {(project.href || project.notebook || project.reports || project.papers) && (
                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                          {project.href && (
                            <Card.Cta
                              href={project.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5"
                            >
                              <GitHubIcon aria-hidden="true" className="h-4 w-4 fill-current" />
                              {t({ en: 'Code on GitHub', fr: 'Code sur GitHub' })}
                            </Card.Cta>
                          )}
                          {project.notebook && (
                            <Card.Cta
                              href={project.notebook}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5"
                            >
                              <SiKaggle aria-hidden="true" className="h-4 w-4" />
                              {t({ en: 'Notebook on Kaggle', fr: 'Notebook sur Kaggle' })}
                            </Card.Cta>
                          )}
                          {project.reports?.map((report) => (
                            <Card.Cta
                              key={report.url}
                              href={report.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5"
                            >
                              <IoDocumentTextOutline aria-hidden="true" className="h-4 w-4" />
                              {t(report.label)}
                            </Card.Cta>
                          ))}
                          {project.papers?.map((paper) => (
                            <Card.Cta
                              key={paper.url}
                              href={paper.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5"
                            >
                              <IoLibraryOutline aria-hidden="true" className="h-4 w-4" />
                              {t(paper.label)}
                            </Card.Cta>
                          ))}
                        </div>
                      )}
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </SimpleLayout>
    </>
  )
}
