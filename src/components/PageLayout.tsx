import clsx from 'clsx'
import { motion } from 'framer-motion'

import { Container } from '@/components/Container'
import { fadeUp, stagger } from '@/lib/motion'

type PageLayoutProps = {
  title: React.ReactNode
  subtitle?: React.ReactNode
  children: React.ReactNode
  className?: string
}

/**
 * Page shell: a left-aligned title (H1) and intro, then the content.
 * The page enters once on load (see src/lib/motion.ts); nothing animates on scroll.
 */
export function PageLayout({ title, subtitle, children, className }: PageLayoutProps) {
  return (
    <motion.div
      className={clsx('pb-16 pt-12 sm:pb-24 sm:pt-16', className)}
      variants={stagger}
      initial="hidden"
      animate="visible"
    >
      <Container>
        <header className="max-w-3xl">
          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-primaryText-900 sm:text-6xl dark:text-primaryText-50"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-2xl text-lg leading-8 text-primaryText-700 dark:text-primaryText-300"
            >
              {subtitle}
            </motion.p>
          )}
        </header>
      </Container>

      <motion.div variants={fadeUp} className="mt-14 sm:mt-20">
        <Container>{children}</Container>
      </motion.div>
    </motion.div>
  )
}
