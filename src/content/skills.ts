import type { IconType } from 'react-icons'
import { FaJava } from 'react-icons/fa'
import {
  SiC,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiDocker,
  SiGit,
  SiGnubash,
  SiJupyter,
  SiKeras,
  SiLatex,
  SiLinux,
  SiMongodb,
  SiNeo4J,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiR,
  SiReact,
  SiScikitlearn,
  SiTensorflow,
} from 'react-icons/si'
import type { I18n } from '@/i18n'

export interface SkillCategory {
  category: I18n<string>
  items: I18n<string[]>
}

const same = (items: string[]): I18n<string[]> => ({ en: items, fr: items })

/** Brand marks shown next to tool names that have one. */
export const skillIcons: Record<string, IconType> = {
  PyTorch: SiPytorch,
  TensorFlow: SiTensorflow,
  Keras: SiKeras,
  'scikit-learn': SiScikitlearn,
  OpenCV: SiOpencv,
  Jupyter: SiJupyter,
  Python: SiPython,
  C: SiC,
  'C++': SiCplusplus,
  Java: FaJava,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  R: SiR,
  Bash: SiGnubash,
  Git: SiGit,
  Docker: SiDocker,
  Linux: SiLinux,
  LaTeX: SiLatex,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Neo4j: SiNeo4J,
  React: SiReact,
  'Next.js': SiNextdotjs,
  'Node.js': SiNodedotjs,
}

export const skills: SkillCategory[] = [
  {
    category: { en: 'Machine learning', fr: 'Machine learning' },
    items: same(['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'Hugging Face Transformers', 'OpenCV', 'Jupyter']),
  },
  {
    category: { en: 'Vision and 3D', fr: 'Vision et 3D' },
    items: {
      en: ['vision-language models (Qwen2-VL, LLaVA)', 'hierarchical document parsing', 'point clouds', 'meshes', '3D CNNs and graph networks', 'segmentation', 'super-resolution', 'feature detection and matching', 'multimodal data'],
      fr: ['modèles vision-langage (Qwen2-VL, LLaVA)', 'parsing hiérarchique de documents', 'nuages de points', 'maillages', 'CNN 3D et réseaux de graphes', 'segmentation', 'super-résolution', 'détection et appariement de points clés', 'données multimodales'],
    },
  },
  {
    category: { en: 'Language models', fr: 'Modèles de langage' },
    items: {
      en: ['RAG and Graph RAG', 'knowledge graphs', 'vector databases', 'information retrieval', 'LoRA/QLoRA fine-tuning', '1.58-bit LLMs (BitNet)', 'language modeling', 'LangChain'],
      fr: ['RAG et Graph RAG', 'graphes de connaissances', 'bases vectorielles', "recherche d'information", 'fine-tuning LoRA/QLoRA', 'LLM à 1,58 bit (BitNet)', 'modélisation du langage', 'LangChain'],
    },
  },
  {
    category: { en: 'Modeling', fr: 'Modélisation' },
    items: {
      en: ['surrogate models', 'transfer learning', 'knowledge distillation', 'GPU training', 'model evaluation and benchmarking'],
      fr: ['modèles de substitution', 'transfer learning', 'distillation de connaissances', 'entraînement sur GPU', 'évaluation et comparaison de modèles'],
    },
  },
  {
    category: { en: 'Mathematics', fr: 'Mathématiques' },
    items: {
      en: ['statistical learning', 'kernel methods', 'convex optimization', 'signal processing'],
      fr: ['apprentissage statistique', 'méthodes à noyaux', 'optimisation convexe', 'traitement du signal'],
    },
  },
  {
    category: { en: 'Programming', fr: 'Programmation' },
    items: same(['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'R', 'MATLAB', 'SQL', 'Bash']),
  },
  {
    category: { en: 'Tools', fr: 'Outils' },
    items: same(['Git', 'Docker', 'Linux', 'Windows', 'LaTeX', 'PostgreSQL', 'MongoDB', 'Neo4j', 'React', 'Next.js', 'Node.js']),
  },
  {
    category: { en: 'Languages', fr: 'Langues' },
    items: {
      en: ['French (native)', 'English (C1)', 'German (A2)'],
      fr: ['français (langue maternelle)', 'anglais (C1)', 'allemand (A2)'],
    },
  },
]
