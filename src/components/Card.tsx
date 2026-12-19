import clsx from 'clsx'
import Image, { type StaticImageData } from 'next/image'

import { LocaleLink } from '@/components/LocaleLink'
import { logoSize, logoToneClass } from '@/lib/logoTone'

/*
 * One entry style for the whole site. Entries are not boxed: each one starts
 * with a thin rule and sits on the page background, like items in a notebook.
 * Experience, volunteer, education, certification, mobility and project
 * entries are all built from these pieces.
 */

type CardProps<T extends React.ElementType> = {
  as?: T
  className?: string
  children?: React.ReactNode
} & Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>

function CardRoot<T extends React.ElementType = 'div'>({
  as,
  className,
  children,
  ...props
}: CardProps<T>) {
  const Component: React.ElementType = as ?? 'div'

  return (
    <Component
      className={clsx(
        className,
        'group relative flex flex-col items-start border-t border-primaryText-300 pt-6 dark:border-primaryText-700'
      )}
      {...props}
    >
      {children}
    </Component>
  )
}

type CardLinkProps = React.ComponentPropsWithoutRef<typeof LocaleLink>

/**
 * Links the title only. No overlay over the whole entry: one would sit above
 * the text and stop visitors from selecting it.
 */
function CardLink({ children, className, ...props }: CardLinkProps) {
  return (
    <LocaleLink
      data-card-link
      className={clsx(
        'decoration-accent-500 decoration-2 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500',
        className
      )}
      {...props}
    >
      {children}
    </LocaleLink>
  )
}

type CardTitleProps = {
  as?: React.ElementType
  href?: string
  className?: string
  children?: React.ReactNode
}

function CardTitle({ as: Component = 'h3', href, className, children }: CardTitleProps) {
  return (
    <Component
      className={clsx(
        className,
        'font-display text-xl font-semibold leading-snug tracking-tight text-primaryText-900 dark:text-primaryText-50'
      )}
    >
      {href ? <CardLink href={href}>{children}</CardLink> : children}
    </Component>
  )
}

/** Secondary line under a title (institution, issuer, university). */
function CardSubtitle({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <p className={clsx(className, 'mt-1 text-base text-primaryText-600 dark:text-primaryText-400')}>
      {children}
    </p>
  )
}

function CardDescription({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <p
      className={clsx(
        className,
        'relative z-10 mt-2 text-base leading-7 text-primaryText-700 dark:text-primaryText-300'
      )}
    >
      {children}
    </p>
  )
}

/** Date / place row. */
function CardMeta({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div
      className={clsx(
        className,
        'flex flex-wrap items-center gap-x-5 gap-y-1 font-display text-sm text-primaryText-500 dark:text-primaryText-400'
      )}
    >
      {children}
    </div>
  )
}

function CardMetaItem({ children }: { children?: React.ReactNode }) {
  return <span>{children}</span>
}

function CardList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul
      role="list"
      className={clsx(
        className,
        'list-disc space-y-2 pl-5 text-base leading-7 text-primaryText-700 marker:text-accent-500 dark:text-primaryText-300'
      )}
    >
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

/** Logo on the page background; dark marks are inverted in dark mode (see logoTone). */
function CardLogo({
  src,
  alt,
  className,
}: {
  src: string | StaticImageData
  alt: string
  className?: string
}) {
  return (
    <div
      className={clsx(
        className,
        'relative z-10 flex h-12 min-w-[3rem] flex-none items-center justify-center'
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={160}
        height={48}
        unoptimized
        style={logoSize(src, { height: 42, maxWidth: 128 })}
        className={clsx('w-auto object-contain', logoToneClass(src))}
      />
    </div>
  )
}

type CardCtaProps = {
  className?: string
  children?: React.ReactNode
  /** When set, renders a standalone link (e.g. external) instead of a label for a Card.Link entry. */
  href?: string
  target?: string
  rel?: string
}

function CardCta({ className, children, href, target, rel }: CardCtaProps) {
  const base =
    'relative z-10 font-display text-sm font-medium text-accent-700 underline decoration-accent-500/40 underline-offset-4 dark:text-accent-300'

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={clsx(
          className,
          base,
          'hover:decoration-accent-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500'
        )}
      >
        {children}
      </a>
    )
  }

  return <div className={clsx(className, base)}>{children}</div>
}

export const Card = Object.assign(CardRoot, {
  Link: CardLink,
  Title: CardTitle,
  Subtitle: CardSubtitle,
  Description: CardDescription,
  Meta: CardMeta,
  MetaItem: CardMetaItem,
  List: CardList,
  Logo: CardLogo,
  Cta: CardCta,
})
