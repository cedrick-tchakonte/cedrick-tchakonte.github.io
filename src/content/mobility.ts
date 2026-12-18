import { type I18n } from '@/i18n';

export type MobilityLocation = {
  city: string;
  country: string;
  image: string;
  description: I18n<string>;
  startDate: string | I18n<string>;
  endDate: string | I18n<string>;
  university: string;
  credit?: string;
};

export const mobilityData: MobilityLocation[] = [
    {
      city: 'Paris',
      country: 'France',
      image: '/images/paris.jpg',
      description: {
        en: 'Where I worked during my studies: at Objectware on fine-tuning vision-language models for hierarchical document parsing, then at RagLogic, at Station F, on a Graph RAG system for financial regulation.',
        fr: "Là où j'ai travaillé pendant mes études : chez Objectware sur le fine-tuning de modèles vision-langage pour le parsing hiérarchique de documents, puis chez RagLogic, à Station F, sur un système de Graph RAG pour la réglementation financière.",
      },
      startDate: '2025',
      endDate: '2026',
      university: 'Objectware, RagLogic (Station F)',
    },
    {
      city: 'Palaiseau',
      country: 'France',
      image: '/images/palaiseau.jpg',
      description: {
        en: "Where I study: final year at ENSTA Paris on the AI track, with master's courses at IP Paris, on the Saclay plateau campus.",
        fr: "Là où j'étudie : dernière année à l'ENSTA Paris en parcours IA, avec des cours de master à l'IP Paris, sur le campus du plateau de Saclay.",
      },
      startDate: '2024',
      endDate: { en: 'Present', fr: 'Présent' },
      university: 'ENSTA Paris (IP Paris)',
      credit: 'Photo: RutoSu / Wikimedia, CC BY-SA 4.0',
    },
    {
      city: 'Poissy',
      country: 'France',
      image: '/images/poissy.jpg',
      description: {
        en: 'My research internship at the Stellantis GrEEn Campus, on predicting pedestrian-protection criteria from 3D vehicle scans.',
        fr: "Mon stage de recherche au GrEEn Campus de Stellantis, sur la prédiction des critères de protection des piétons à partir de scans 3D de véhicules.",
      },
      startDate: '2026',
      endDate: '2026',
      university: 'Stellantis GrEEn Campus',
      credit: 'Photo: Akiry / Wikimedia, CC BY-SA 3.0',
    },
    {
      city: 'Grenoble',
      country: 'France',
      image: '/images/grenoble.jpg',
      description: {
        en: 'R&D internship at STMicroelectronics, on generating digital twins and using LLMs to read technical documentation.',
        fr: "Stage de R&D chez STMicroelectronics, sur la génération de jumeaux numériques et l'usage des LLM pour lire la documentation technique.",
      },
      startDate: '2025',
      endDate: '2025',
      university: 'STMicroelectronics',
    },
    {
      city: 'Yamoussoukro',
      country: 'Côte d\'Ivoire',
      image: '/images/yamoussoukro.jpg',
      description: {
        en: "One week there for the oral entrance exams of École Polytechnique.",
        fr: "Une semaine sur place pour les oraux du concours d'entrée à l'École polytechnique.",
      },
      startDate: '2023',
      endDate: '2023',
      university: 'Institut National Polytechnique Félix Houphouët-Boigny',
    },
  ];
