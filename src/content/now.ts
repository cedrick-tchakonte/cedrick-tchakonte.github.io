import type { I18n } from '@/i18n'

export type NowItem = {
  label: I18n<string>
  text: I18n<string>
}

/** "What I'm doing now" rows on the home page. */
export const now: NowItem[] = [
  {
    label: { en: 'At school', fr: "À l'école" },
    text: {
      en: "Final year at ENSTA Paris on the AI track, plus master's courses at IP Paris, mostly deep learning, language modeling and 3D point clouds.",
      fr: "Dernière année à l'ENSTA Paris en parcours IA, avec des cours de master à l'IP Paris, surtout en apprentissage profond, en modélisation du langage et sur les nuages de points 3D.",
    },
  },
  {
    label: { en: 'Next', fr: 'Ensuite' },
    text: {
      en: 'A six-month end-of-studies internship from April 2027, in a research team, ideally on multimodal models (VLMs, VLAs), LLM post-training, vision or 3D data.',
      fr: "Un stage de fin d'études de six mois à partir d'avril 2027, dans une équipe de recherche, idéalement sur les modèles multimodaux (VLM, VLA), le post-entraînement des LLM, la vision ou les données 3D.",
    },
  },
  {
    label: { en: 'Before', fr: 'Avant' },
    text: {
      en: 'At Stellantis I trained 3D models that predict pedestrian-protection criteria from vehicle scans, to cut down on simulations and crash tests. At Objectware I fine-tuned vision-language models (Qwen2-VL, LLaVA) to recover the hierarchical structure of documents from page images, and I worked on language models at STMicroelectronics and, until November 2026, RagLogic.',
      fr: "Chez Stellantis, j'ai entraîné des modèles 3D qui prédisent des critères de protection des piétons à partir de scans de véhicules, pour limiter les simulations et les essais de choc. Chez Objectware, j'ai fine-tuné des modèles vision-langage (Qwen2-VL, LLaVA) pour retrouver la structure hiérarchique de documents à partir de l'image des pages, et j'ai travaillé sur les modèles de langage chez STMicroelectronics et, jusqu'en novembre 2026, RagLogic.",
    },
  },
]
