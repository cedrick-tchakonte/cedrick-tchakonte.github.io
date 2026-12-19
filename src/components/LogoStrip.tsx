import clsx from 'clsx'
import Image, { type StaticImageData } from 'next/image'

import { Container } from '@/components/Container'
import { useT } from '@/i18n'
import { logoToneClass } from '@/lib/logoTone'
import objectwareLogo from '@/images/logos/objectware.svg'
import stellantisLogo from '@/images/logos/stellantis.svg'
import stMicroLogo from '@/images/logos/stmicroelectronics.png'
import taepLogo from '@/images/logos/taep.png'

const logos: { name: string; src: string | StaticImageData }[] = [
  { name: 'ENSTA Paris', src: '/images/logo/ensta.png' },
  { name: 'Institut Polytechnique de Paris', src: '/images/logo/ip-paris.png' },
  { name: 'Stellantis', src: stellantisLogo },
  { name: 'STMicroelectronics', src: stMicroLogo },
  { name: 'Objectware', src: objectwareLogo },
  { name: 'TAEP, Junior-Entreprise ENSTA', src: taepLogo },
]

/** Home page: schools and companies, as one quiet row of logos on the page background. */
const LogoStrip = () => {
  const t = useT()

  return (
    <Container className="mt-16 sm:mt-20">
      <p className="font-display text-sm text-primaryText-500 dark:text-primaryText-400">
        {t({ en: 'Where I have studied and worked', fr: "Là où j'ai étudié et travaillé" })}
      </p>
      <ul role="list" className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {logos.map((logo) => (
          <li
            key={logo.name}
            className="flex h-16 items-center justify-center rounded-sm border border-primaryText-200 px-3 dark:border-primaryText-800"
          >
            <Image
              src={logo.src}
              alt={logo.name}
              title={logo.name}
              width={160}
              height={48}
              unoptimized
              className={clsx('max-h-9 w-auto max-w-full object-contain', logoToneClass(logo.src))}
            />
          </li>
        ))}
      </ul>
    </Container>
  )
}

export default LogoStrip
