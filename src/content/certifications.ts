import type { StaticImageData } from 'next/image'

import type { I18n } from '@/i18n'
import deeplearningAiLogo from '@/images/logos/deeplearning-ai.png'
import epflLogo from '@/images/logos/epfl.png'
import fortinetLogo from '@/images/logos/fortinet.png'
import gdpLogo from '@/images/logos/gdp.png'
import imtLogo from '@/images/logos/imt.svg'
import michiganLogo from '@/images/logos/michigan.png'

export interface Certification {
  name: string | I18n<string>
  issuer: string
  date: I18n<string>
  description: I18n<string>
  logo?: StaticImageData
  verificationLink?: string
}

export const certifications: Certification[] = [
  {
    name: 'Promote your Scientific Results',
    issuer: 'Coursera | Institut Mines-Télécom',
    date: { en: 'December 2026', fr: 'Décembre 2026' },
    description: {
      en: 'How to pitch my research clearly to different audiences, present and answer questions at scientific events, and handle interviews with journalists. Passed with 100%.',
      fr: "Présenter clairement ma recherche à différents publics, intervenir et répondre aux questions lors d'événements scientifiques, et préparer une interview avec des journalistes. Obtenu avec 100 %.",
    },
    logo: imtLogo,
  },
  {
    name: 'Machine Learning Specialization',
    issuer: 'Stanford University & DeepLearning.AI',
    date: { en: 'March 2025', fr: 'Mars 2025' },
    description: {
      en: 'Foundations of supervised learning, neural networks and decision trees, unsupervised learning, recommender systems and reinforcement learning.',
      fr: "Fondamentaux de l'apprentissage supervisé, des réseaux de neurones et arbres de décision, de l'apprentissage non supervisé, des systèmes de recommandation et de l'apprentissage par renforcement.",
    },
    logo: deeplearningAiLogo,
  },
  {
    name: 'Deep Learning Specialization',
    issuer: 'deeplearning.ai',
    date: { en: 'April 2025', fr: 'Avril 2025' },
    description: {
      en: 'Neural networks and deep learning, with applications in computer vision, natural language processing and sequence models.',
      fr: "Réseaux de neurones et deep learning, avec des applications en vision par ordinateur, en traitement automatique du langage naturel et dans les modèles de séquences.",
    },
    logo: deeplearningAiLogo,
    verificationLink: 'https://coursera.org/share/cfca8d6b98c3ddaf10ac87c8971ee486',
  },
  {
    name: { en: 'Project Management', fr: 'Gestion de projet' },
    issuer: 'Centrale Lille',
    date: { en: 'November 2024', fr: 'Novembre 2024' },
    description: {
      en: 'Project management fundamentals: planning, team coordination, risk management and Agile methodologies.',
      fr: "Fondamentaux de la gestion de projet : planification, coordination d'équipe, gestion des risques et méthodologies Agile.",
    },
    logo: gdpLogo,
    verificationLink: 'https://certification.gestiondeprojet.pm/GdP24AP/GdP24PC-TCJavHuPA.pdf',
  },
  {
    name: {
      en: 'Programming for Everybody (Getting Started with Python)',
      fr: 'Programmation pour tous (Mise en route de Python)',
    },
    issuer: 'Coursera | University of Michigan',
    date: { en: 'February 2023', fr: 'Février 2023' },
    description: {
      en: 'The basics of programming with Python for everyone: how to build a program from a series of simple instructions.',
      fr: "Les bases de la programmation avec Python pour tous : comment construire un programme à partir d'une série d'instructions simples.",
    },
    logo: michiganLogo,
    verificationLink: 'https://coursera.org/share/6685c3e76863eafdd0896d26bed78336',
  },
  {
    name: 'Initiation à la programmation en Java',
    issuer: 'Coursera | Ecole Polytechnique Fédérale de Lausanne',
    date: { en: 'December 2022', fr: 'Décembre 2022' },
    description: {
      en: 'Fundamentals of programming and object-oriented design in Java (variables, control structures, classes, objects) through hands-on exercises.',
      fr: "Fondamentaux de la programmation et de la conception orientée objet en Java (variables, structures de contrôle, classes, objets) à travers des exercices pratiques.",
    },
    logo: epflLogo,
    verificationLink: 'https://coursera.org/share/57909ae0d46dc914244f165bbb010689',
  },
  {
    name: 'FCF - Fortinet Certified Fundamentals in Cybersecurity',
    issuer: 'Fortinet',
    date: { en: 'April 2024', fr: 'Avril 2024' },
    description: {
      en: 'Foundational cybersecurity knowledge and skills, covering the latest trends and how to protect an organization from cyber threats.',
      fr: "Connaissances et compétences de base en cybersécurité, couvrant les dernières tendances et la manière de protéger une organisation contre les cybermenaces.",
    },
    logo: fortinetLogo,
    verificationLink: 'https://training.fortinet.com/local/cert/my/certificate.php?badge=84',
  },
  {
    name: 'FCA - Fortinet Certified Associate in Cybersecurity',
    issuer: 'Fortinet',
    date: { en: 'April 2024', fr: 'Avril 2024' },
    description: {
      en: 'Configuration and management of FortiGate devices: firewall policies, security profiles and VPNs.',
      fr: "Configuration et gestion des équipements FortiGate : politiques de pare-feu, profils de sécurité et VPN.",
    },
    logo: fortinetLogo,
    verificationLink: 'https://training.fortinet.com/local/cert/my/certificate.php?badge=85',
  },
]
