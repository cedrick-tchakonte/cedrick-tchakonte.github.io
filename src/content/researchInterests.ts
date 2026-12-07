import type { I18n } from '@/i18n'

export interface ResearchInterest {
  title: I18n<string>
  description: I18n<string>
  /** Where the interest comes from (experience, project or course). */
  basis: I18n<string>
}

export const researchInterests: ResearchInterest[] = [
  {
    title: { en: 'Multimodal models, VLMs and VLAs', fr: 'Modèles multimodaux, VLM et VLA' },
    description: {
      en: 'Models that learn from images, 3D data and text at the same time: vision-language models (VLMs), and vision-language-action models (VLAs) that turn what they see and read into actions, for robots for instance.',
      fr: "Des modèles qui apprennent à la fois des images, des données 3D et du texte : les modèles vision-langage (VLM), et les modèles vision-langage-action (VLA) qui traduisent ce qu'ils voient et lisent en actions, pour un robot par exemple.",
    },
    basis: {
      en: 'Multimodal dataset at Stellantis',
      fr: 'Jeu de données multimodal chez Stellantis',
    },
  },
  {
    title: { en: 'Learned Simulation', fr: 'Simulation apprise' },
    description: {
      en: 'Models that replace costly physical simulations, and their evaluation.',
      fr: 'Modèles qui remplacent des simulations physiques coûteuses, et leur évaluation.',
    },
    basis: {
      en: 'Surrogate models at Stellantis',
      fr: 'Modèles de substitution chez Stellantis',
    },
  },
  {
    title: {
      en: '3D Deep Learning and Computer Vision',
      fr: 'Deep learning 3D et vision par ordinateur',
    },
    description: {
      en: 'Learning from 3D scans, meshes and images.',
      fr: 'Apprendre à partir de scans 3D, maillages et images.',
    },
    basis: {
      en: 'Stellantis, Point Clouds and 3D Modeling course',
      fr: 'Stellantis, cours Nuages de points et modélisation 3D',
    },
  },
  {
    title: {
      en: 'LLM post-training and specialized domains',
      fr: 'Post-entraînement des LLM et domaines spécialisés',
    },
    description: {
      en: 'What happens after pre-training: supervised fine-tuning, preference learning and reinforcement learning (RLHF, DPO), efficient adaptation (LoRA/QLoRA), and how to make a model reliable in a field with little data.',
      fr: "Ce qui se passe après le pré-entraînement : fine-tuning supervisé, apprentissage par préférences et par renforcement (RLHF, DPO), adaptation légère (LoRA/QLoRA), et comment rendre un modèle fiable dans un domaine où il y a peu de données.",
    },
    basis: {
      en: 'RagLogic, STMicroelectronics, Language Modeling course',
      fr: 'RagLogic, STMicroelectronics, cours Language Modeling',
    },
  },
  {
    title: {
      en: 'Efficient Deep Learning and Model Compression',
      fr: 'Deep learning efficace et compression des modèles',
    },
    description: {
      en: 'Smaller and faster neural networks at inference: quantization, parameter-efficient adaptation (LoRA/QLoRA), lightweight architectures (ShuffleNet, EfficientNet), and what compression costs in accuracy compared with the original model.',
      fr: "Des réseaux de neurones plus légers et plus rapides à l'inférence : quantification, adaptation légère (LoRA/QLoRA), architectures compactes (ShuffleNet, EfficientNet), et ce que la compression coûte en précision face au modèle d'origine.",
    },
    basis: {
      en: 'LoRA/QLoRA fine-tuning, lightweight models at Stellantis',
      fr: 'Fine-tuning LoRA/QLoRA, modèles légers chez Stellantis',
    },
  },
  {
    title: { en: 'Robustness of Vision Models', fr: 'Robustesse des modèles de vision' },
    description: {
      en: 'How vision models react to small, targeted input changes.',
      fr: 'Comment les modèles de vision réagissent à de petites modifications ciblées.',
    },
    basis: {
      en: 'Adversarial attacks on segmentation models',
      fr: 'Attaques adverses sur modèles de segmentation',
    },
  },
]
