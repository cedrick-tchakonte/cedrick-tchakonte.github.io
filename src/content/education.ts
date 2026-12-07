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
      en: "Taken alongside my final year at ENSTA Paris. The full list is on the courses page.",
      fr: "Suivi en parallèle de ma dernière année à l'ENSTA Paris. La liste complète est sur la page des cours.",
    },
    highlights: {
      en: [
        'Convex Analysis and Optimization Theory, Kernel Machines, Natural Language Processing and LLMs, Point Clouds and 3D Modeling',
      ],
      fr: [
        "Analyse convexe et théorie de l'optimisation, Kernel Machines, NLP et LLM, Nuages de points et modélisation 3D",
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
