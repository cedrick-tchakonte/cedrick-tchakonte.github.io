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
      en: "Final year at ENSTA Paris on the AI track, plus master's courses at IP Paris and in the MVA, mostly deep learning, language modeling and 3D point clouds.",
      fr: "Dernière année à l'ENSTA Paris en parcours IA, avec des cours de master à l'IP Paris et au MVA, surtout en apprentissage profond, en modélisation du langage et sur les nuages de points 3D.",
    },
  },
  {
    label: { en: 'At work', fr: 'En entreprise' },
    text: {
      en: "At RagLogic, through ENSTA's Junior Enterprise, I build the AI side of a Graph RAG system that reads financial regulation and links its obligations together.",
      fr: "Chez RagLogic, via la Junior-Entreprise de l'ENSTA, je construis la partie IA d'un système de Graph RAG qui lit des textes de réglementation financière et relie leurs obligations entre elles.",
    },
  },
  {
    label: { en: 'Before', fr: 'Avant' },
    text: {
      en: 'At Stellantis I trained 3D models that predict pedestrian-protection criteria from vehicle scans, to cut down on simulations and crash tests. Earlier, I worked on language models at STMicroelectronics and Objectware.',
      fr: "Chez Stellantis, j'ai entraîné des modèles 3D qui prédisent des critères de protection des piétons à partir de scans de véhicules, pour limiter les simulations et les essais de choc. Avant cela, j'ai travaillé sur les modèles de langage chez STMicroelectronics et Objectware.",
    },
  },
]
