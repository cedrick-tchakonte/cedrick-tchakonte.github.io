import type { I18n } from '@/i18n'

export interface EducationBackground {
  degree: I18n<string>
  institution: I18n<string>
  logo: string
  startDate: I18n<string>
  endDate: I18n<string>
  description: I18n<string>
  highlights: I18n<string[]>
}

export const educationBackground: EducationBackground[] = [
  {
    degree: {
      en: "Master's Degree, Data Science and Artificial Intelligence",
      fr: 'Master Data Science et Intelligence Artificielle',
    },
    institution: {
      en: 'Institut Polytechnique de Paris',
      fr: 'Institut Polytechnique de Paris',
    },
    logo: '/images/logo/ip-paris.png',
    startDate: { en: 'September 2026', fr: 'Septembre 2026' },
    endDate: { en: 'December 2027', fr: 'Décembre 2027' },
    description: {
      en: "Pursued alongside my final year at ENSTA Paris, with graduate courses from IP Paris's Data Science and Data & AI masters and the MVA master (ENS Paris-Saclay).",
      fr: "Suivi en parallèle de ma dernière année à l'ENSTA Paris, avec des cours des masters Data Science et Data & IA de l'IP Paris et du master MVA (ENS Paris-Saclay).",
    },
    highlights: {
      en: [
        'M2 Data Science (École Polytechnique): Convex Analysis and Optimization Theory',
        'M2 Data & AI (IP Paris): Kernel Machines, Deep Learning, Language Modeling',
        'MVA (ENS Paris-Saclay): Point Clouds and 3D Modeling',
      ],
      fr: [
        "M2 Data Science (École polytechnique) : Analyse convexe et théorie de l'optimisation",
        'M2 Data & IA (IP Paris) : Méthodes à noyaux, Deep Learning, Language Modeling',
        'MVA (ENS Paris-Saclay) : Nuages de points et modélisation 3D',
      ],
    },
  },
  {
    degree: {
      en: 'M.Eng. in Artificial Intelligence & Cyber-Physical Systems (Final Year)',
      fr: "Diplôme d'ingénieur, spécialité Intelligence Artificielle & Systèmes Cyber-Physiques (dernière année)",
    },
    institution: {
      en: 'ENSTA Paris (Institut Polytechnique de Paris)',
      fr: 'ENSTA Paris (Institut Polytechnique de Paris)',
    },
    logo: '/images/logo/ensta.png',
    startDate: { en: 'August 2024', fr: 'Août 2024' },
    endDate: { en: 'December 2027', fr: 'Décembre 2027' },
    description: {
      en: 'Final year on the artificial intelligence track, with machine learning, image recognition, microprocessor architecture and robot navigation.',
      fr: "Dernière année en parcours intelligence artificielle, avec de l'apprentissage automatique, de la reconnaissance d'images, de l'architecture des microprocesseurs et de la navigation robotique.",
    },
    highlights: {
      en: [
        'Courses: machine learning, image recognition, statistical learning, control theory, robot navigation',
        'Admissible to École Polytechnique; admitted to ENSTA Paris, Télécom Paris and ENSAE (international entrance exam)',
      ],
      fr: [
        "Cours : machine learning, reconnaissance d'images, apprentissage statistique, automatique, navigation robotique",
        "Admissible à l'École polytechnique ; admis à l'ENSTA Paris, Télécom Paris et l'ENSAE (concours international)",
      ],
    },
  },
]
