import type { I18n } from '@/i18n'

export interface CourseGroup {
  area: I18n<string>
  courses: I18n<string>[]
}

export interface CourseYear {
  year: string
  label: I18n<string>
  groups: CourseGroup[]
}

const same = (s: string): I18n<string> => ({ en: s, fr: s })

export const courseYears: CourseYear[] = [
  {
    year: '2026-2027',
    label: {
      en: "Final year at ENSTA Paris, AI track, research profile, with master's courses at IP Paris",
      fr: "Dernière année à l'ENSTA Paris, parcours IA, profil recherche, avec des cours de master à l'IP Paris",
    },
    groups: [
      {
        area: { en: 'Deep learning and vision', fr: 'Apprentissage profond et vision' },
        courses: [
          same('Deep Learning I'),
          same('Deep Learning II'),
          same('Deep Learning-based Computer Vision'),
          { en: 'Point Clouds and 3D Modeling', fr: 'Nuages de points et modélisation 3D' },
          same('GPU for Deep Learning'),
        ],
      },
      {
        area: { en: 'Language models', fr: 'Modèles de langage' },
        courses: [
          same('Language Modeling'),
          same('Natural Language Processing and Large Language Models'),
        ],
      },
      {
        area: { en: 'Machine learning and mathematics', fr: 'Machine learning et mathématiques' },
        courses: [
          same('Kernel Machines'),
          same('Convex Analysis and Optimization Theory'),
          same('Probabilistic Models and Machine Learning'),
          same('Reinforcement Learning'),
          { en: 'Game Theory', fr: 'Théorie des jeux' },
        ],
      },
      {
        area: { en: 'AI and robotics', fr: 'IA et robotique' },
        courses: [
          same('Logics and Symbolic AI'),
          { en: 'Learning for Robotics', fr: 'Apprentissage pour la robotique' },
          { en: 'Constraint Programming', fr: 'Programmation par contraintes' },
        ],
      },
      {
        area: { en: 'Engineering', fr: 'Ingénierie' },
        courses: [
          same('MLOps'),
          { en: 'Predictive Maintenance', fr: 'Maintenance prédictive' },
        ],
      },
      {
        area: { en: 'Economics', fr: 'Économie' },
        courses: [{ en: 'Digital Economy', fr: 'Économie du numérique' }],
      },
    ],
  },
  {
    year: '2024-2025',
    label: { en: 'Second year at ENSTA Paris', fr: "Deuxième année à l'ENSTA Paris" },
    groups: [
      {
        area: { en: 'Machine learning and vision', fr: 'Machine learning et vision' },
        courses: [
          { en: 'Machine Learning', fr: 'Apprentissage automatique' },
          { en: 'Statistical Learning', fr: 'Apprentissage statistique' },
          { en: 'Image Recognition', fr: "Reconnaissance d'images" },
        ],
      },
      {
        area: { en: 'Robotics and control', fr: 'Robotique et automatique' },
        courses: [
          { en: 'Control Theory', fr: 'Automatique' },
          { en: 'Mobile Robot Navigation (ROB201)', fr: 'Navigation de robots mobiles (ROB201)' },
        ],
      },
      {
        area: { en: 'Computing', fr: 'Informatique' },
        courses: [
          { en: 'Parallel Programming (OS202)', fr: 'Programmation parallèle (OS202)' },
          { en: 'Object-Oriented Programming in C++', fr: 'Programmation orientée objet en C++' },
        ],
      },
    ],
  },
]
