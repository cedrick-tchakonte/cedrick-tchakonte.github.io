import type { StaticImageData } from 'next/image'

import { Card } from '@/components/Card'

export type EntryCardProps = {
  logo: StaticImageData
  logoAlt: string
  /** Role, e.g. "Machine Learning Research Intern". */
  title: string
  /** Organization, e.g. "Stellantis". */
  organization: string
  date: string
  location: string
  bullets: string[]
  link: { url: string; label: string }
}

/**
 * One row of a timeline (Experience and Volunteer pages): dates and place in
 * the left column, the role and what was done in the right one.
 */
export function EntryCard({
  logo,
  logoAlt,
  title,
  organization,
  date,
  location,
  bullets,
  link,
}: EntryCardProps) {
  return (
    <Card className="w-full sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
      <Card.Meta className="flex-col !items-start !gap-y-0">
        <Card.MetaItem>{date}</Card.MetaItem>
        <Card.MetaItem>{location}</Card.MetaItem>
      </Card.Meta>

      <div className="mt-4 min-w-0 sm:mt-0">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Card.Title href={link.url}>{title}</Card.Title>
            <Card.Subtitle>{organization}</Card.Subtitle>
          </div>
          <Card.Logo src={logo} alt={logoAlt} />
        </div>
        <Card.List items={bullets} className="mt-4" />
      </div>
    </Card>
  )
}
