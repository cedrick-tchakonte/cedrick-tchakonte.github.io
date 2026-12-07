import { type I18n } from '@/i18n'

export interface Project {
  title: I18n<string>
  description: I18n<string>
  /** Course or setting, and year when known. */
  context?: I18n<string>
  /** Public GitHub repository; omitted when the code isn't published. */
  href?: string
}

export interface ProjectGroup {
  name: I18n<string>
  projects: Project[]
}

export const projectGroups: ProjectGroup[] = [
  {
    name: { en: 'Deep learning and vision', fr: 'Apprentissage profond et vision' },
    projects: [
      {
        title: {
          en: 'Distilling a vision transformer into a ResNet-18',
          fr: 'Distiller un vision transformer dans un ResNet-18',
        },
        description: {
          en: 'Knowledge distillation from a ViT-B/16 teacher to a ResNet-18 student on ImageNet-100: can a small convolutional network learn what a much larger transformer has learned, and what does it lose on the way?',
          fr: "Distillation de connaissances d'un ViT-B/16 enseignant vers un ResNet-18 élève sur ImageNet-100 : un petit réseau convolutif peut-il apprendre ce qu'un transformer bien plus grand a appris, et que perd-il au passage ?",
        },
        context: { en: 'Technical exercise, Kaggle, 2026', fr: 'Exercice technique, Kaggle, 2026' },
      },
      {
        title: {
          en: 'Adversarial attacks on segmentation models',
          fr: 'Attaques adverses sur des modèles de segmentation',
        },
        description: {
          en: 'Targeted and untargeted FGSM attacks on DeepLabV3 and FCN (PyTorch, MS-COCO). Small perturbations, invisible to the eye, are enough to break the segmentation, and some of them transfer from one architecture to the other.',
          fr: "Attaques FGSM ciblées et non ciblées sur DeepLabV3 et FCN (PyTorch, MS-COCO). De petites perturbations, invisibles à l'œil, suffisent à casser la segmentation, et certaines se transfèrent d'une architecture à l'autre.",
        },
        href: 'https://github.com/cedrick-tchakonte/attack_segmentation',
      },
      {
        title: {
          en: 'Retinal vessel segmentation in SLO images',
          fr: 'Segmentation des vaisseaux rétiniens en ophtalmoscopie SLO',
        },
        description: {
          en: 'Segmenting the blood vessels of the retina without deep learning, with derivative operators and vascular and morphological filters. Two approaches compared against the IOSTAR ground truth.',
          fr: "Segmenter les vaisseaux sanguins de la rétine sans deep learning, avec des opérateurs de dérivation et des filtres vasculaires et morphologiques. Deux approches comparées à la vérité terrain IOSTAR.",
        },
      },
      {
        title: {
          en: 'Super-resolution and neural style transfer',
          fr: 'Super-résolution et transfert de style',
        },
        description: {
          en: 'CNN classifiers on MNIST and CIFAR-10, a super-resolution CNN compared with linear interpolation, then style transfer and Deep Dream with a pretrained VGG19.',
          fr: "Classifieurs CNN sur MNIST et CIFAR-10, un CNN de super-résolution comparé à l'interpolation linéaire, puis transfert de style et Deep Dream avec un VGG19 pré-entraîné.",
        },
        context: { en: 'Deep learning labs', fr: 'TP de deep learning' },
      },
      {
        title: {
          en: 'Skin detection and feature matching',
          fr: 'Détection de peau et appariement de points clés',
        },
        description: {
          en: 'Pixel-level skin detection (Bayesian classification, K-means) on the Essex dataset, and an OpenCV pipeline (Harris, ORB, KAZE) that matches points between images taken at different scales.',
          fr: "Détection de peau au pixel (classification bayésienne, K-means) sur le jeu de données Essex, et un pipeline OpenCV (Harris, ORB, KAZE) qui apparie des points entre des images prises à des échelles différentes.",
        },
        context: { en: 'Image recognition course, ENSTA Paris', fr: "Cours de reconnaissance d'images, ENSTA Paris" },
        href: 'https://github.com/cedrick-tchakonte/Reconnaissance_images',
      },
    ],
  },
  {
    name: { en: 'Language models', fr: 'Modèles de langage' },
    projects: [
      {
        title: {
          en: 'Statistical and neural language models',
          fr: 'Modèles de langage statistiques et neuronaux',
        },
        description: {
          en: 'n-gram models (add-k smoothing) against small and large LSTMs (PyTorch) on COGS, measuring perplexity in and out of distribution. All of them degrade when asked to generalize compositionally, the LSTMs included.',
          fr: "Des modèles n-grammes (lissage add-k) face à de petits et grands LSTM (PyTorch) sur COGS, en mesurant la perplexité dans et hors distribution. Tous se dégradent quand il faut généraliser de façon compositionnelle, LSTM compris.",
        },
        context: { en: 'Language Modeling course, IP Paris, 2026', fr: 'Cours Language Modeling, IP Paris, 2026' },
      },
      {
        title: {
          en: 'Generating poetry character by character',
          fr: 'Générer de la poésie caractère par caractère',
        },
        description: {
          en: 'A character-level LSTM (Keras) trained on Les Fleurs du Mal, used to compare greedy decoding, temperature and top-k sampling, and beam search.',
          fr: "Un LSTM au niveau caractère (Keras) entraîné sur Les Fleurs du Mal, pour comparer le décodage glouton, l'échantillonnage avec température et top-k, et la recherche en faisceau.",
        },
        context: { en: 'Language Modeling course, IP Paris, 2026', fr: 'Cours Language Modeling, IP Paris, 2026' },
      },
    ],
  },
  {
    name: { en: 'Software and systems', fr: 'Logiciel et systèmes' },
    projects: [
      {
        title: {
          en: '4D navigation for VTOL aircraft',
          fr: 'Navigation 4D pour aéronefs VTOL',
        },
        description: {
          en: 'Trajectories for vertical take-off aircraft on a 3D globe, with weather as a fourth dimension (Next.js, TypeScript, CesiumJS).',
          fr: "Des trajectoires pour aéronefs à décollage vertical sur un globe 3D, avec la météo comme quatrième dimension (Next.js, TypeScript, CesiumJS).",
        },
        context: { en: 'With Technoplane', fr: 'Avec Technoplane' },
        href: 'https://github.com/cedrick-tchakonte/nextjs-ts-gps-4d',
      },
      {
        title: { en: 'Comic book reader', fr: 'Liseuse de bandes dessinées' },
        description: {
          en: 'A desktop reader in C++ and Qt 6 for CBZ, CBR and PDF files, with a page cache, image filters, tags and tables of contents.',
          fr: "Une liseuse de bureau en C++ et Qt 6 pour les fichiers CBZ, CBR et PDF, avec cache de pages, filtres d'image, tags et tables des matières.",
        },
        context: { en: 'Team project', fr: "Projet d'équipe" },
        href: 'https://github.com/cedrick-tchakonte/Comic-Book-Reader',
      },
      {
        title: { en: 'Intrusion detection system', fr: "Système de détection d'intrusion" },
        description: {
          en: "Arduino, motion sensors and small cameras that send an alert to the owner's phone, with a Python/Flask server and a React Native app.",
          fr: "Un Arduino, des capteurs de mouvement et de petites caméras qui envoient une alerte sur le téléphone du propriétaire, avec un serveur Python/Flask et une application React Native.",
        },
        context: { en: 'Team project', fr: "Projet d'équipe" },
        href: 'https://github.com/cedrick-tchakonte/Syst-me_detection_d_intrusion',
      },
      {
        title: { en: 'Desktop chatbot', fr: 'Chatbot de bureau' },
        description: {
          en: 'A PyQt5 chatbot that answers simple questions and gives the weather through the OpenWeatherMap API.',
          fr: "Un chatbot PyQt5 qui répond à des questions simples et donne la météo via l'API OpenWeatherMap.",
        },
        context: { en: 'Personal project', fr: 'Projet personnel' },
        href: 'https://github.com/cedrick-tchakonte/chatbot',
      },
    ],
  },
]
