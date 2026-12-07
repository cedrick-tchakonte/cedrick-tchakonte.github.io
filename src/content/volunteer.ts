import type { StaticImageData } from 'next/image'
import type { I18n } from '@/i18n'
import enstafrikLogo from '@/images/logos/enstafrik.png'
import ryzomLogo from '@/images/logos/ryzom.svg'
import taepLogo from '@/images/logos/taep.png'

export interface VolunteerActivity {
  title: I18n<string>
  organization: string
  date: I18n<string>
  description: I18n<string[]>
  location: I18n<string>
  link: { url: string; label: string }
  logo: StaticImageData
}

export const volunteerActivities: VolunteerActivity[] = [
  {
    title: { en: 'Student Consultant', fr: 'Consultant étudiant' },
    organization: 'TAEP (ENSTA Paris Junior Enterprise)',
    date: { en: '2024 - Present', fr: '2024 - Présent' },
    description: {
      en: ['Technical projects for industrial clients.'],
      fr: ['Projets techniques pour des clients industriels.'],
    },
    location: { en: 'ENSTA Paris, France', fr: 'ENSTA Paris, France' },
    link: { url: 'https://www.taep.fr/', label: 'TAEP' },
    logo: taepLogo,
  },
  {
    title: { en: 'Treasurer', fr: 'Trésorier' },
    organization: 'ENSTAFRIK Association',
    date: { en: 'April 2025 - Present', fr: 'Avril 2025 - Présent' },
    description: {
      en: [
        "I manage the association's budget and look for sponsors.",
        'We organize cultural events around Africa for the ENSTA community.',
      ],
      fr: [
        "Je gère le budget de l'association et je cherche des sponsors.",
        "Nous organisons des événements culturels autour de l'Afrique pour la communauté de l'ENSTA.",
      ],
    },
    location: { en: 'ENSTA Paris, France', fr: 'ENSTA Paris, France' },
    link: { url: 'https://www.ensta-paris.fr/', label: 'ENSTAFRIK Association' },
    logo: enstafrikLogo,
  },
  {
    title: { en: 'Volunteer', fr: 'Bénévole' },
    organization: "Ryz'Ôm Joëlettes (Disability Inclusion Association)",
    date: { en: 'November 2024 - Present', fr: 'Novembre 2024 - Présent' },
    description: {
      en: [
        'With a team of about thirty volunteers, we push joëlettes (one-wheeled all-terrain chairs) during running races, so that people with reduced mobility can take part, up to ten per race.',
        'I also teach high school students how to assemble and steer a joëlette.',
      ],
      fr: [
        "Avec une trentaine de bénévoles, nous poussons des joëlettes pendant des courses, pour que des personnes à mobilité réduite puissent y participer, jusqu'à dix par course.",
        "J'apprends aussi à des lycéens à monter et à manœuvrer une joëlette.",
      ],
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    link: { url: 'https://www.ryzom-joelettes.fr/', label: "Ryz'Ôm Joëlettes" },
    logo: ryzomLogo,
  },
]
