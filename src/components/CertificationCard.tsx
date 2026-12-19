import type { StaticImageData } from 'next/image'

import { Card } from '@/components/Card'
import { useT } from '@/i18n'

interface Certification {
  name: string
  issuer: string
  date: string
  description: string
  logo?: string | StaticImageData
  verificationLink?: string
}

/** One certification: issuer logo, name, date, short description and proof link. */
const CertificationCard = ({
  certification,
}: {
  certification: Certification
}) => {
  const t = useT()

  return (
    <Card className="h-full">
      {certification.logo && (
        <Card.Logo src={certification.logo} alt={`${certification.issuer} logo`} className="mb-6" />
      )}

      <Card.Title className="line-clamp-2">
        {certification.name}
      </Card.Title>
      <Card.Subtitle>{certification.issuer}</Card.Subtitle>
      <Card.Meta className="mt-2">
        <Card.MetaItem>{certification.date}</Card.MetaItem>
      </Card.Meta>

      <Card.Description className="mt-3">
        {certification.description}
      </Card.Description>

      {certification.verificationLink && (
        <div className="mt-4">
          <Card.Cta
            href={certification.verificationLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t({ en: 'Verify certification', fr: 'Vérifier la certification' })}
          </Card.Cta>
        </div>
      )}
    </Card>
  )
}

export default CertificationCard
