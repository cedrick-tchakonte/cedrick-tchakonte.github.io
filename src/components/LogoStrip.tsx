import clsx from 'clsx'
import Image, { type StaticImageData } from 'next/image'

import { Container } from '@/components/Container'
import { useT } from '@/i18n'
import { logoSize, logoToneClass } from '@/lib/logoTone'
import enstaLogo from '@/images/logos/ensta.png'
import ipParisLogo from '@/images/logos/ip-paris.png'
import objectwareLogo from '@/images/logos/objectware.svg'
import stellantisLogo from '@/images/logos/stellantis.svg'
import stMicroLogo from '@/images/logos/stmicroelectronics.png'
import taepLogo from '@/images/logos/taep.png'

const logos: { name: string; src: StaticImageData }[] = [
  { name: 'ENSTA Paris', src: enstaLogo },
  { name: 'Institut Polytechnique de Paris', src: ipParisLogo },
  { name: 'Stellantis', src: stellantisLogo },
  { name: 'STMicroelectronics', src: stMicroLogo },
  { name: 'Objectware', src: objectwareLogo },
  { name: 'TAEP, Junior-Entreprise ENSTA', src: taepLogo },
]

/**
 * Home page: schools and companies as one quiet row, with no frames and in
 * muted grey, so the row stays a footnote to the text; each logo takes its
 * colours back on hover.
 */
const LogoStrip = () => {
  const t = useT()

  return (
    <Container className="mt-16 sm:mt-20">
      <p className="font-display text-sm text-primaryText-500 dark:text-primaryText-400">
        {t({ en: 'Where I have studied and worked', fr: "Là où j'ai étudié et travaillé" })}
      </p>
      <ul role="list" className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-6">
        {logos.map((logo) => (
          <li key={logo.name} className="flex items-center">
            <Image
              src={logo.src}
              alt={logo.name}
              title={logo.name}
              unoptimized
              style={logoSize(logo.src, { height: 38, maxWidth: 120 })}
              className={clsx(
                'object-contain opacity-60 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0',
                logoToneClass(logo.src)
              )}
            />
          </li>
        ))}
      </ul>
    </Container>
  )
}

export default LogoStrip
