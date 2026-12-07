import { Fragment, useState } from 'react'
import { Popover, Transition, Menu } from '@headlessui/react'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { LocaleLink } from '@/components/LocaleLink'
import { useLocale, useT, type I18n } from '@/i18n'
import { CloseIcon, ChevronDownIcon, SunIcon, MoonIcon } from '@/images/icons/NavIcons'
import siteMetadata from '@/data/siteMetadata'

type NavLink = {
  name: I18n<string>
  href: string
  submenu?: { name: I18n<string>; href: string }[]
}

const siteNavLinks: NavLink[] = siteMetadata.siteNavLinks

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500'

// Desktop items: plain text; the current section gets a thick yellow underline.
const navItemBase = clsx(
  'flex items-center gap-1.5 whitespace-nowrap py-1 text-[0.95rem] underline-offset-[10px] transition-colors',
  focusRing
)
const navItemActive =
  'text-primaryText-900 underline decoration-sun decoration-[3px] dark:text-primaryText-50'
const navItemIdle =
  'text-primaryText-600 hover:text-primaryText-900 dark:text-primaryText-400 dark:hover:text-primaryText-50'

const panelSurface =
  'border border-primaryText-200 bg-white dark:border-primaryText-800 dark:bg-primaryText-900'

const panelItem = (current: boolean, highlighted = false) =>
  clsx(
    'block px-3 py-2 text-[0.95rem]',
    focusRing,
    current
      ? 'font-semibold text-accent-700 dark:text-accent-300'
      : highlighted
      ? 'bg-primaryText-100 text-primaryText-900 dark:bg-primaryText-800 dark:text-primaryText-50'
      : 'text-primaryText-700 hover:bg-primaryText-100 hover:text-primaryText-900 dark:text-primaryText-300 dark:hover:bg-primaryText-800 dark:hover:text-primaryText-50'
  )

const textButton = clsx(
  'flex h-9 min-w-[2.25rem] items-center justify-center px-1 font-display text-sm font-semibold text-primaryText-600 transition-colors hover:text-primaryText-900 dark:text-primaryText-400 dark:hover:text-primaryText-50',
  focusRing
)

function DropdownMenu({ link }: { link: NavLink }) {
  const { pathname } = useLocale()
  const t = useT()
  const isActive = link.submenu?.some((item) => pathname === item.href)

  return (
    <li className="relative">
      <Menu as="div" className="relative">
        {({ open }) => (
          <>
            <Menu.Button
              className={clsx(navItemBase, isActive || open ? navItemActive : navItemIdle)}
            >
              <span>{t(link.name)}</span>
              <ChevronDownIcon
                className={clsx('h-auto w-2 stroke-current opacity-60', open && 'rotate-180')}
              />
            </Menu.Button>
            <Transition
              as={Fragment}
              enter="transition-opacity duration-150"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity duration-100"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Menu.Items
                className={clsx(
                  'absolute left-0 z-50 mt-3 w-60 origin-top-left py-1 focus:outline-none',
                  panelSurface
                )}
              >
                {link.submenu?.map((item) => {
                  const current = pathname === item.href
                  return (
                    <Menu.Item key={item.href}>
                      {({ active }) => (
                        <LocaleLink
                          href={item.href}
                          aria-current={current ? 'page' : undefined}
                          className={panelItem(current, active)}
                        >
                          {t(item.name)}
                        </LocaleLink>
                      )}
                    </Menu.Item>
                  )
                })}
              </Menu.Items>
            </Transition>
          </>
        )}
      </Menu>
    </li>
  )
}

function DesktopNavigation(props: React.ComponentPropsWithoutRef<'nav'>) {
  const t = useT()
  const { pathname } = useLocale()

  return (
    <nav {...props}>
      <ul className="flex items-center gap-6 xl:gap-7">
        {siteNavLinks.map((link) =>
          link.submenu ? (
            <DropdownMenu key={link.name.en} link={link} />
          ) : (
            <li key={link.href}>
              <LocaleLink
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className={clsx(navItemBase, pathname === link.href ? navItemActive : navItemIdle)}
              >
                {t(link.name)}
              </LocaleLink>
            </li>
          )
        )}
      </ul>
    </nav>
  )
}

function MobileNavGroup({ link }: { link: NavLink }) {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocale()
  const t = useT()

  if (!link.submenu) {
    return (
      <li>
        <Popover.Button
          as={LocaleLink}
          href={link.href}
          aria-current={pathname === link.href ? 'page' : undefined}
          className={panelItem(pathname === link.href)}
        >
          {t(link.name)}
        </Popover.Button>
      </li>
    )
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={clsx(panelItem(false), 'flex w-full items-center justify-between text-left')}
      >
        {t(link.name)}
        <ChevronDownIcon
          className={clsx('h-auto w-2.5 stroke-current opacity-60', isOpen && 'rotate-180')}
        />
      </button>
      {isOpen && (
        <ul className="mb-2 ml-3 border-l border-primaryText-200 pl-2 dark:border-primaryText-800">
          {link.submenu.map((item) => (
            <li key={item.href}>
              <Popover.Button
                as={LocaleLink}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={panelItem(pathname === item.href)}
              >
                {t(item.name)}
              </Popover.Button>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

function MobileNavigation(props: React.ComponentPropsWithoutRef<typeof Popover>) {
  return (
    <Popover {...props}>
      <Popover.Button className={textButton}>Menu</Popover.Button>
      <Transition
        as={Fragment}
        enter="transition-opacity duration-150"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity duration-100"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <Popover.Panel
          focus
          className={clsx(
            'fixed inset-x-0 top-0 z-50 max-h-[100dvh] overflow-y-auto px-4 pb-6 pt-4 sm:px-8',
            panelSurface
          )}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-display text-lg font-semibold">{siteMetadata.author}</span>
            <Popover.Button aria-label="Close menu" className={textButton}>
              <CloseIcon className="h-6 w-6" />
            </Popover.Button>
          </div>
          <nav>
            <ul className="-mx-3">
              {siteNavLinks.map((link) => (
                <MobileNavGroup key={link.name.en} link={link} />
              ))}
            </ul>
          </nav>
        </Popover.Panel>
      </Transition>
    </Popover>
  )
}

function ModeToggle() {
  function toggleMode() {
    // Avoid every element animating its colors during the switch.
    document.documentElement.classList.add('[&_*]:!transition-none')
    window.setTimeout(() => {
      document.documentElement.classList.remove('[&_*]:!transition-none')
    }, 0)

    const isSystemDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDarkMode = document.documentElement.classList.toggle('dark')

    if (isDarkMode === isSystemDarkMode) {
      delete window.localStorage.isDarkMode
    } else {
      window.localStorage.isDarkMode = isDarkMode
    }
  }

  return (
    <button type="button" aria-label="Toggle dark mode" className={textButton} onClick={toggleMode}>
      <SunIcon className="h-5 w-5 fill-none stroke-current dark:hidden" />
      <MoonIcon className="hidden h-5 w-5 fill-none stroke-current dark:block" />
    </button>
  )
}

function LanguageToggle() {
  const { locale, toggleLocale } = useLocale()
  const label = locale === 'en' ? 'Passer en français' : 'Switch to English'

  return (
    <button type="button" onClick={toggleLocale} aria-label={label} title={label} className={textButton}>
      {locale === 'en' ? 'FR' : 'EN'}
    </button>
  )
}

export function Header() {
  return (
    <header className="relative z-40 border-b border-primaryText-200 dark:border-primaryText-800">
      <Container>
        <div className="flex h-16 items-center justify-between gap-6">
          <LocaleLink
            href="/"
            className={clsx(
              'font-display text-lg font-bold tracking-tight text-primaryText-900 dark:text-primaryText-50',
              focusRing
            )}
          >
            {siteMetadata.author}
          </LocaleLink>
          <div className="flex items-center gap-2 lg:gap-6">
            <DesktopNavigation className="hidden lg:block" />
            <div className="flex items-center gap-1 lg:border-l lg:border-primaryText-200 lg:pl-4 lg:dark:border-primaryText-800">
              <LanguageToggle />
              <ModeToggle />
            </div>
            <MobileNavigation className="lg:hidden" />
          </div>
        </div>
      </Container>
    </header>
  )
}
