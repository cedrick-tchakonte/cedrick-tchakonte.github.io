import clsx from 'clsx'

type SectionHeadingProps = {
  title: React.ReactNode
  subtitle?: React.ReactNode
  /** 2 = section heading (default), 3 = subsection heading. */
  level?: 2 | 3
  className?: string
}

/** Left-aligned section heading shared by every page. */
export function SectionHeading({ title, subtitle, level = 2, className }: SectionHeadingProps) {
  const Heading = level === 2 ? 'h2' : 'h3'

  return (
    <div className={className}>
      <Heading
        className={clsx(
          'font-display font-semibold tracking-tight text-primaryText-900 dark:text-primaryText-50',
          level === 2 ? 'text-3xl sm:text-4xl' : 'text-2xl'
        )}
      >
        {title}
      </Heading>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-7 text-primaryText-600 dark:text-primaryText-400">
          {subtitle}
        </p>
      )}
    </div>
  )
}
