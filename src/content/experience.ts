import type { StaticImageData } from 'next/image'
import type { I18n } from '@/i18n'
import stellantisLogo from '@/images/logos/stellantis.svg'
import taepLogo from '@/images/logos/taep.png'
import objectwareLogo from '@/images/logos/objectware.svg'
import stMicroLogo from '@/images/logos/stmicroelectronics.png'

export interface ExperienceItem {
  title: I18n<string>
  company: I18n<string>
  date: I18n<string>
  description: I18n<string[]>
  location: I18n<string>
  link: { url: string; label: string }
  logo: StaticImageData
}

export const experiences: ExperienceItem[] = [
  {
    title: {
      en: 'Machine Learning Research Intern',
      fr: 'Stagiaire de recherche en Machine Learning',
    },
    company: { en: 'Stellantis', fr: 'Stellantis' },
    date: { en: 'Feb 2026 - Aug 2026', fr: 'Févr. 2026 - Août 2026' },
    description: {
      en: [
        'Built a multimodal dataset from 3D scans, meshes and crash-test results (Euro, China and Japan NCAP).',
        'Trained 3D models (CNNs and graph networks) to predict pedestrian-protection criteria, using transfer learning from ResNet, ShuffleNet and EfficientNet.',
        'Compared their predictions with physical tests and finite-element simulations, so they can be used early in the design process.',
        'Wrote a Python tool (PyVista, PyQt5) that draws the Euro NCAP pedestrian-protocol markings on a 3D vehicle model, used to prepare the data.',
      ],
      fr: [
        "Constitution d'un jeu de données multimodal à partir de scans 3D, de maillages et de résultats d'essais de choc (Euro, China et Japan NCAP).",
        'Entraînement de modèles 3D (CNN et réseaux de graphes) pour prédire les critères de protection des piétons, avec du transfer learning depuis ResNet, ShuffleNet et EfficientNet.',
        "Comparaison des prédictions aux essais physiques et aux simulations par éléments finis, pour qu'elles puissent servir dès les premières phases de conception.",
        "Écriture d'un outil Python (PyVista, PyQt5) qui trace les marquages du protocole piéton Euro NCAP sur un modèle 3D de véhicule, utilisé pour préparer les données.",
      ],
    },
    location: { en: 'GrEEn Campus Poissy, France', fr: 'GrEEn Campus Poissy, France' },
    link: { url: 'https://www.stellantis.com/', label: 'Stellantis' },
    logo: stellantisLogo,
  },
  {
    title: { en: 'Junior AI Engineer', fr: 'Ingénieur IA junior' },
    company: {
      en: 'RagLogic (with TAEP, Junior Enterprise of ENSTA)',
      fr: "RagLogic (avec TAEP, Junior-Entreprise de l'ENSTA)",
    },
    date: { en: 'Nov 2025 - Nov 2026', fr: 'Nov. 2025 - Nov. 2026' },
    description: {
      en: [
        'I worked on the AI side of an assistant for financial regulation, which uses LLMs to extract entities and relations from the texts and build a knowledge graph.',
        'Hybrid retrieval that combines vector search and graph traversal, more relevant than standard RAG on these texts.',
        'Compared open models (Gemma 4B, Mistral 7B, Qwen 14B) on extracting legal obligations from European fund regulation (AIFMD).',
        'Fine-tuning of small language models with LoRA and QLoRA to keep compute costs down.',
      ],
      fr: [
        "Je me suis occupé de la partie IA d'un assistant d'analyse de la réglementation financière, qui extrait par LLM les entités et les relations des textes pour en faire un graphe de connaissances.",
        "Recherche hybride qui combine recherche vectorielle et parcours du graphe, plus pertinente qu'un RAG classique sur ces textes.",
        "Comparaison de modèles ouverts (Gemma 4B, Mistral 7B, Qwen 14B) sur l'extraction d'obligations juridiques dans la réglementation européenne des fonds (AIFMD).",
        'Fine-tuning de petits modèles de langage avec LoRA et QLoRA pour limiter le coût de calcul.',
      ],
    },
    location: { en: 'Station F, Paris, France', fr: 'Station F, Paris, France' },
    link: { url: 'https://www.taep.fr/', label: 'TAEP' },
    logo: taepLogo,
  },
  {
    title: {
      en: 'Machine Learning Research Intern',
      fr: 'Stagiaire de recherche en Machine Learning',
    },
    company: { en: 'Objectware', fr: 'Objectware' },
    date: { en: 'Sept 2025 - Jan 2026', fr: 'Sept. 2025 - Janv. 2026' },
    description: {
      en: [
        'Decision-support tools built on LLMs and NLP, for predictive analytics and business automation.',
        'Fine-tuning of small language models with LoRA and QLoRA on business-specific tasks.',
      ],
      fr: [
        "Outils d'aide à la décision fondés sur des LLM et du NLP, pour l'analyse prédictive et l'automatisation en entreprise.",
        'Fine-tuning de petits modèles de langage avec LoRA et QLoRA sur des tâches métier.',
      ],
    },
    location: { en: 'Paris, France', fr: 'Paris, France' },
    link: { url: 'https://www.objectware.fr/', label: 'Objectware' },
    logo: objectwareLogo,
  },
  {
    title: {
      en: 'R&D Intern, AI for Embedded Systems',
      fr: 'Stagiaire R&D, IA pour systèmes embarqués',
    },
    company: { en: 'STMicroelectronics', fr: 'STMicroelectronics' },
    date: { en: 'May 2025 - Aug 2025', fr: 'Mai 2025 - Août 2025' },
    description: {
      en: [
        'Automatic generation of C++ digital twins from SoC documentation, a task where current LLMs struggle because hardware code (Verilog, VHDL) is rare in their training data.',
        'Tried several approaches, from RAG over vector databases to LoRA/QLoRA fine-tuning.',
        'The result was picked up by several ST divisions (automotive, RF, microcontrollers).',
      ],
      fr: [
        "Génération automatique de jumeaux numériques en C++ à partir de la documentation des SoC, une tâche où les LLM actuels peinent car le code matériel (Verilog, VHDL) est rare dans leurs données d'entraînement.",
        'Essai de plusieurs approches, du RAG sur bases vectorielles au fine-tuning LoRA/QLoRA.',
        'Le résultat a été repris par plusieurs divisions de ST (automobile, RF, microcontrôleurs).',
      ],
    },
    location: { en: 'Grenoble, France', fr: 'Grenoble, France' },
    link: { url: 'https://www.st.com/', label: 'STMicroelectronics' },
    logo: stMicroLogo,
  },
]
