import type { StaticImageData } from 'next/image'
import amiLogo from '@/images/dreams/ami.png'
import deepmindLogo from '@/images/dreams/deepmind.png'
import metaLogo from '@/images/dreams/meta.png'
import milaLogo from '@/images/dreams/mila.png'
import kyutaiLogo from '@/images/dreams/kyutai.png'
import mistralLogo from '@/images/dreams/mistral.png'
import anthropicLogo from '@/images/dreams/anthropic.png'
import openaiLogo from '@/images/dreams/openai.png'
import nvidiaLogo from '@/images/dreams/nvidia.png'
import microsoftLogo from '@/images/dreams/microsoft.png'
import huggingfaceLogo from '@/images/dreams/huggingface.png'
import xaiLogo from '@/images/dreams/xai.png'
import type { I18n } from '@/i18n'

/** Research teams whose work I follow, with what they are known for. */
export interface Lab {
  name: string
  focus: I18n<string>
  href: string
  logo: StaticImageData
}

export const labs: Lab[] = [
  { name: 'AMI Labs', focus: { en: 'World models, Paris', fr: 'Modèles du monde, Paris' }, href: 'https://amilabs.xyz/', logo: amiLogo },
  { name: 'Google DeepMind', focus: { en: 'From AlphaFold to Gemini', fr: "D'AlphaFold à Gemini" }, href: 'https://deepmind.google/', logo: deepmindLogo },
  { name: 'Meta FAIR', focus: { en: 'Self-supervised learning and vision', fr: 'Apprentissage auto-supervisé et vision' }, href: 'https://ai.meta.com/research/', logo: metaLogo },
  { name: 'Mila', focus: { en: 'Academic lab, Montreal', fr: 'Laboratoire académique, Montréal' }, href: 'https://mila.quebec/en', logo: milaLogo },
  { name: 'Kyutai', focus: { en: 'Open science, speech models, Paris', fr: 'Science ouverte, modèles de parole, Paris' }, href: 'https://kyutai.org/', logo: kyutaiLogo },
  { name: 'Mistral AI', focus: { en: 'Open-weight language models, Paris', fr: 'Modèles de langage ouverts, Paris' }, href: 'https://mistral.ai/', logo: mistralLogo },
  { name: 'Anthropic', focus: { en: 'Interpretability and safety', fr: 'Interprétabilité et sûreté' }, href: 'https://www.anthropic.com/', logo: anthropicLogo },
  { name: 'OpenAI', focus: { en: 'Large language models', fr: 'Grands modèles de langage' }, href: 'https://openai.com/', logo: openaiLogo },
  { name: 'NVIDIA Research', focus: { en: 'Generative models, simulation, robotics', fr: 'Modèles génératifs, simulation, robotique' }, href: 'https://www.nvidia.com/en-us/research/', logo: nvidiaLogo },
  { name: 'Microsoft Research', focus: { en: 'Fundamental research', fr: 'Recherche fondamentale' }, href: 'https://www.microsoft.com/en-us/research/', logo: microsoftLogo },
  { name: 'Hugging Face', focus: { en: 'Open-source models and tools', fr: 'Modèles et outils open source' }, href: 'https://huggingface.co/', logo: huggingfaceLogo },
  { name: 'xAI', focus: { en: 'Large language models', fr: 'Grands modèles de langage' }, href: 'https://x.ai/', logo: xaiLogo },
]

export const vision: I18n<string>[] = [
  {
    en: 'I like mathematics, and what I enjoy in deep learning is trying to understand why a model works, not only making it work. The projects I learned the most from are the ones where the data was scarce or odd, and where I had to think before training anything.',
    fr: "J'aime les mathématiques, et ce qui me plaît dans l'apprentissage profond, c'est d'essayer de comprendre pourquoi un modèle fonctionne, pas seulement de le faire fonctionner. Les projets où j'ai le plus appris sont ceux où les données étaient rares ou étranges, et où il fallait réfléchir avant d'entraîner quoi que ce soit.",
  },
  {
    en: 'So the plan is simple: an end-of-studies internship in a research team, then a PhD, then research as a job.',
    fr: "Le plan est donc assez simple, un stage de fin d'études dans une équipe de recherche, puis une thèse, puis la recherche comme métier.",
  },
]

export interface Goal {
  title: I18n<string>
  description: I18n<string>
}

/** In order: what comes next, then after. */
export const goals: Goal[] = [
  {
    title: { en: 'End-of-studies internship, from April 2027', fr: "Stage de fin d'études, à partir d'avril 2027" },
    description: {
      en: 'Six months in a research lab or an industrial research team, in France or abroad, ideally on multimodal models (VLMs, VLAs), LLM post-training, vision or 3D data.',
      fr: "Six mois dans un laboratoire ou une équipe de recherche industrielle, en France ou à l'étranger, idéalement sur les modèles multimodaux (VLM, VLA), le post-entraînement des LLM, la vision ou les données 3D.",
    },
  },
  {
    title: { en: 'A PhD', fr: 'Une thèse' },
    description: {
      en: 'Spend three years on one hard question, with people who know more than I do.',
      fr: "Passer trois ans sur une question difficile, avec des gens qui en savent plus que moi.",
    },
  },
  {
    title: { en: 'Research as a job', fr: 'La recherche comme métier' },
    description: {
      en: 'In a lab or in industry, as long as the work is published and the problems are real.',
      fr: "Dans un laboratoire ou en entreprise, tant que le travail est publié et que les problèmes sont réels.",
    },
  },
]
