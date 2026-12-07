import React from 'react'
import Image, { type StaticImageData } from 'next/image'

import { Card } from '@/components/Card'
import { useT } from '@/i18n'

type Location = {
  city: string
  country: string
  image: string | StaticImageData
  description: string
  startDate: string
  endDate: string
  university?: string
  credit?: string
}

type InternationalMobilityCardProps = {
  location: Location
}

/** One city: photo, place, dates and what I did there. */
const InternationalMobilityCard = ({
  location,
}: InternationalMobilityCardProps) => {
  const t = useT()

  return (
    <Card className="h-full">
      {/* Photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-primaryText-100 dark:bg-primaryText-800">
        <Image
          src={location.image}
          alt={location.city}
          className="object-cover"
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
      </div>

      {/* City, place and dates */}
      <Card.Title className="mt-6">
        {location.city}, {location.country}
      </Card.Title>
      {location.university && (
        <Card.Subtitle>{location.university}</Card.Subtitle>
      )}
      <Card.Meta className="mt-2">
        <Card.MetaItem>
          {location.startDate === location.endDate
            ? location.startDate
            : `${location.startDate} - ${location.endDate}`}
        </Card.MetaItem>
      </Card.Meta>

      <p className="mt-4 text-base leading-7 text-primaryText-700 dark:text-primaryText-300">
        {location.description}
      </p>

      {location.credit && (
        <p className="mt-auto pt-4 text-xs text-primaryText-500">
          {location.credit}
        </p>
      )}
    </Card>
  )
}

export default InternationalMobilityCard
