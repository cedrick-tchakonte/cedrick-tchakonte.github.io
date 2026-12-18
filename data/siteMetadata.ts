import type { I18n } from '@/i18n'

interface NavSubLink {
  name: I18n<string>
  href: string
}

interface NavLink {
  name: I18n<string>
  href: string
  submenu?: NavSubLink[]
}

interface SiteMetadata {
  title: I18n<string>
  description: I18n<string>
  author: string
  authorHeadline: I18n<string>
  authorAbout: I18n<string>
  authorAboutExtended: I18n<string>
  socials: {
    x: string
    facebook: string
    github: string
    linkedin: string
    instagram: string
  }
  siteUrl: string
  /** One-page CV, public PDF in public/cv/ */
  cv: I18n<string>
  email: string
  phoneNumber: string
  contactTitle: I18n<string>
  contactSubtitle: I18n<string>
  analytics: {
    plausibleDataDomain: string
    googleAnalyticsId: string
  }
  siteNavLinks: NavLink[]
  siteRepo: string
  experience: {
    title: I18n<string>
    intro: I18n<string>
  }
}

const siteMetadata: SiteMetadata = {
  title: {
    en: 'Cedrick Tchakonte',
    fr: 'Cedrick Tchakonte',
  },
  description: {
    en: 'Cedrick Tchakonte, final-year engineering student in artificial intelligence at ENSTA Paris (IP Paris). Deep learning, computer vision, multimodal models (VLMs, VLAs) and 3D data.',
    fr: "Cedrick Tchakonte, élève ingénieur en dernière année d'intelligence artificielle à l'ENSTA Paris (IP Paris). Apprentissage profond, vision par ordinateur, modèles multimodaux (VLM, VLA) et données 3D.",
  },
  author: 'Cedrick Tchakonte',
  authorHeadline: {
    en: 'AI engineering student at ENSTA Paris',
    fr: "Élève ingénieur en IA à l'ENSTA Paris",
  },
  authorAbout: {
    en: "I'm in my final year of engineering at ENSTA Paris, on the artificial intelligence track. I mostly work on deep learning and computer vision, and what excites me most right now is multimodal AI, VLMs and VLAs. I would like research to become my job.",
    fr: "Je suis en dernière année d'école d'ingénieurs à l'ENSTA Paris, en parcours intelligence artificielle. Je travaille surtout sur l'apprentissage profond et la vision par ordinateur, et ce qui me passionne le plus en ce moment, c'est l'IA multimodale, les VLM et les VLA. J'aimerais faire de la recherche mon métier.",
  },
  authorAboutExtended: {
    en: "I joined ENSTA Paris in 2024 and I am now in my final year, on the artificial intelligence track, and I also take master's courses at IP Paris.\n\nAt Stellantis I worked on pedestrian safety. The question was whether a model could predict, from a 3D scan of a vehicle front, the injury criteria that are normally measured with crash tests and finite-element simulations. I built the dataset and trained 3D models (CNNs and graph networks) on it. That internship taught me most of what I know about data that is scarce, messy and expensive to produce.\n\nBefore that, at STMicroelectronics, I looked at why language models struggle to write hardware code, a niche field with very little training data. At Objectware I fine-tuned vision-language models (Qwen2-VL, LLaVA) to parse documents hierarchically: from the image of the pages, rebuild the tree of headings, sections, lists and tables that off-the-shelf models flatten into plain text. I also benchmarked BitNet, a language model with 1.58-bit weights that runs on a CPU, for the tools built on top. It is the work that drew me to multimodal models. Then, until November 2026, I worked at RagLogic, through ENSTA's Junior Enterprise, on a Graph RAG system for financial regulation.\n\nAfter these years in industry, I want to move closer to research. I am looking for a six-month end-of-studies internship from April 2027, in a lab or a research team, in France or abroad, and I am open to a PhD afterwards.",
    fr: "J'ai rejoint l'ENSTA Paris en 2024 et je suis aujourd'hui en dernière année, en parcours intelligence artificielle, et je suis aussi des cours de master à l'IP Paris.\n\nChez Stellantis, j'ai travaillé sur la sécurité des piétons. La question était de savoir si un modèle pouvait prédire, à partir du scan 3D de l'avant d'un véhicule, les critères de blessure qu'on mesure d'habitude avec des essais de choc et des simulations par éléments finis. J'ai construit le jeu de données et entraîné des modèles 3D dessus (réseaux convolutifs et réseaux de graphes). C'est là que j'ai le plus appris sur les données rares, imparfaites et chères à produire.\n\nAvant cela, chez STMicroelectronics, je me suis penché sur la difficulté des modèles de langage à écrire du code matériel, un domaine de niche où il existe très peu de données d'entraînement. Chez Objectware, j'ai fine-tuné des modèles vision-langage (Qwen2-VL, LLaVA) pour le parsing hiérarchique de documents : à partir de l'image des pages, reconstruire l'arbre des titres, sections, listes et tableaux que les modèles de base aplatissent en texte brut. J'ai aussi évalué BitNet, un modèle de langage aux poids sur 1,58 bit qui tourne sur CPU, pour les outils construits par-dessus. C'est ce travail qui m'a amené vers les modèles multimodaux. Enfin, jusqu'en novembre 2026, j'ai travaillé chez RagLogic, via la Junior-Entreprise de l'ENSTA, sur un système de Graph RAG pour la réglementation financière.\n\nAprès ces années en entreprise, j'ai envie de me rapprocher de la recherche. Je cherche un stage de fin d'études de six mois à partir d'avril 2027, dans un laboratoire ou une équipe de recherche, en France ou à l'étranger, et je suis ouvert à une thèse ensuite.",
  },
  socials: {
    x: 'https://x.com/Cdrick237',
    facebook: 'https://www.facebook.com/profile.php?id=100011695911246',
    github: 'https://github.com/cedrick-tchakonte',
    linkedin: 'https://www.linkedin.com/in/cedrick-tchakonte',
    instagram: 'https://www.instagram.com/cedrick_frame',
  },
  siteUrl: 'https://cedrick-tchakonte.github.io',
  cv: { en: '/cv/CV_Cedrick_Tchakonte_EN.pdf', fr: '/cv/CV_Cedrick_Tchakonte_FR.pdf' },
  email: 'cedrick.tchakonte@ensta.fr',
  phoneNumber: '+33 7 58 74 41 86',
  contactTitle: { en: 'Contact', fr: 'Contact' },
  contactSubtitle: {
    en: 'For an internship, a PhD position or a question about one of my projects, the simplest is to write to me. I usually answer within a couple of days.',
    fr: "Pour un stage, une thèse ou une question sur l'un de mes projets, le plus simple est de m'écrire. Je réponds en général sous deux jours.",
  },
  analytics: {
    plausibleDataDomain: 'cedricktchakonte.com', // e.g. tailwind-nextjs-starter-blog.vercel.app
    googleAnalyticsId: 'G-XXXXXXX', // e.g. UA-000000-2 or G-XXXXXXX
  },
  siteNavLinks: [
    { name: { en: 'About', fr: 'À propos' }, href: '/about' },
    {
      name: { en: 'Background', fr: 'Parcours' },
      href: '#',
      submenu: [
        { name: { en: 'Experience', fr: 'Expérience' }, href: '/experience' },
        { name: { en: 'Education', fr: 'Formation' }, href: '/education' },
        { name: { en: 'Courses', fr: 'Cours' }, href: '/courses' },
        { name: { en: 'Certifications', fr: 'Certifications' }, href: '/certifications' },
        { name: { en: 'Places', fr: 'Lieux' }, href: '/international-mobility' },
      ],
    },
    {
      name: { en: 'Work', fr: 'Travaux' },
      href: '#',
      submenu: [
        { name: { en: 'Projects', fr: 'Projets' }, href: '/projects' },
        { name: { en: 'Research interests', fr: 'Thèmes de recherche' }, href: '/research-interests' },
        { name: { en: 'Skills', fr: 'Compétences' }, href: '/skills' },
      ],
    },
    {
      name: { en: 'Outside work', fr: 'À côté' },
      href: '#',
      submenu: [
        { name: { en: 'Volunteering', fr: 'Associatif' }, href: '/volunteer' },
        { name: { en: 'Hobbies', fr: 'Loisirs' }, href: '/hobbies' },
        { name: { en: "Where I'm headed", fr: 'Ce que je vise' }, href: '/dreams' },
      ],
    },
    { name: { en: 'Contact', fr: 'Contact' }, href: '/contact' },
  ],
  siteRepo: 'https://github.com/cedrick-tchakonte/cedrick-tchakonte.github.io',
  experience: {
    title: { en: 'Experience', fr: 'Expérience' },
    intro: {
      en: 'Four positions in industry since 2025, between 3D vision and language models.',
      fr: 'Quatre expériences en entreprise depuis 2025, entre vision 3D et modèles de langage.',
    },
  },
}

export default siteMetadata
