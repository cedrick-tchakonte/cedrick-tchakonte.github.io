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
        'Built a multimodal dataset from 3D scans, meshes and impact-test data (Euro/China/Japan NCAP).',
        'Designed 3D CNN/GNN surrogate models with transfer learning (ResNet, ShuffleNet, EfficientNet) to predict pedestrian-protection metrics.',
        'Benchmarked them against physical tests and finite-element simulations to support early-stage safety optimization.',
        'Wrote a Python tool (PyVista, PyQt5) that draws the Euro NCAP pedestrian-protocol markings on a 3D vehicle model, used to prepare the data.',
      ],
      fr: [
        "Constitution d'un jeu de données multimodal (scans 3D, maillages, essais de choc Euro/China/Japan NCAP).",
        'Conception de modèles de substitution 3D CNN/GNN avec transfer learning (ResNet, ShuffleNet, EfficientNet) pour prédire les critères de protection des piétons.',
        'Comparaison aux essais physiques et aux simulations par éléments finis, pour aider à optimiser la sécurité en avant-projet.',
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
        'Co-developed an AI assistant for financial regulatory analysis, focusing on the AI layer: a Graph RAG pipeline building knowledge graphs from regulatory corpora via LLM-based entity and relation extraction.',
        'Combined vector search with graph traversal for hybrid retrieval, improving relevance over standard RAG.',
        'Built LLM/NLP decision-support systems for regulatory compliance; fine-tuned small language models with LoRA/QLoRA to cut compute cost.',
        'Compared open models (Gemma 4B, Mistral 7B, Qwen 14B) on extracting legal obligations from European fund regulation (AIFMD).',
      ],
      fr: [
        "Co-développement d'un assistant IA d'analyse réglementaire financière, centré sur la couche IA : pipeline Graph RAG bâtissant des graphes de connaissances depuis des corpus réglementaires (extraction d'entités et de relations par LLM).",
        "Combinaison de la recherche vectorielle et du parcours de graphe pour une recherche hybride, améliorant la pertinence par rapport au RAG classique.",
        "Développement de systèmes d'aide à la décision LLM/NLP pour la conformité réglementaire ; fine-tuning de petits modèles de langage avec LoRA/QLoRA pour réduire le coût de calcul.",
        "Comparaison de modèles ouverts (Gemma 4B, Mistral 7B, Qwen 14B) sur l'extraction d'obligations juridiques dans la réglementation européenne des fonds (AIFMD).",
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
        'Automated C++ Digital-Twin generation from SoC documentation, a task where current LLMs struggle with hardware code (Verilog/VHDL).',
        'Explored several approaches (RAG with vector databases, LoRA/QLoRA fine-tuning).',
        'Solution integrated across ST divisions (automotive, RF, MCUs).',
      ],
      fr: [
        'Génération automatique de modèles C++ de jumeaux numériques à partir de la documentation SoC, une tâche où les LLM actuels butent sur le code matériel (Verilog/VHDL).',
        'Exploration de plusieurs approches (RAG avec bases vectorielles, fine-tuning LoRA/QLoRA).',
        'Solution intégrée dans plusieurs divisions ST (automobile, RF, microcontrôleurs).',
      ],
    },
    location: { en: 'Grenoble, France', fr: 'Grenoble, France' },
    link: { url: 'https://www.st.com/', label: 'STMicroelectronics' },
    logo: stMicroLogo,
  },
]
