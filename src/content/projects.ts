import { type I18n } from '@/i18n'

export interface Project {
  title: I18n<string>
  description: I18n<string>
  /** Course or setting, and year when known. */
  context?: I18n<string>
  /** Public GitHub repository; omitted when the code isn't published. */
  href?: string
  /** Written reports (PDF served from public/reports), each with a short label. */
  reports?: { label: I18n<string>; url: string }[]
  /** Public Kaggle notebook, run with its results. */
  notebook?: string
  /** Papers the project studies, linked at their official source (DOI, arXiv). */
  papers?: { label: I18n<string>; url: string }[]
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
          en: 'I reimplemented distillation methods from the literature (Hinton et al., DeiT, FitNets, Liu et al.) in PyTorch and compared them on 8 student models, measuring accuracy, robustness, calibration and inference cost. The best ResNet-18 keeps 88% of the ViT-B/16 accuracy on ImageNet-100 (77.7% against 88.3%) with 7.7 times fewer parameters and 9.7 times fewer FLOPs.',
          fr: "J'ai réimplémenté des méthodes de distillation issues d'articles (Hinton et al., DeiT, FitNets, Liu et al.) en PyTorch et je les ai comparées sur 8 modèles élèves, en mesurant précision, robustesse, calibration et coût d'inférence. Le meilleur ResNet-18 garde 88 % de la précision du ViT-B/16 sur ImageNet-100 (77,7 % contre 88,3 %) avec 7,7 fois moins de paramètres et 9,7 fois moins de FLOPs.",
        },
        context: { en: 'Technical exercise, Kaggle, 2026', fr: 'Exercice technique, Kaggle, 2026' },
        notebook: 'https://www.kaggle.com/code/cegeek23/distill-starter',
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
        reports: [
          {
            label: { en: 'Report (PDF)', fr: 'Rapport (PDF)' },
            url: '/reports/attaques-adverses-segmentation.pdf',
          },
        ],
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
        context: {
          en: 'Image analysis course, ENSTA Paris, 2024-2025, in pairs',
          fr: "Cours d'analyse d'images, ENSTA Paris, 2024-2025, en binôme",
        },
        reports: [
          {
            label: { en: 'Report (PDF)', fr: 'Rapport (PDF)' },
            url: '/reports/segmentation-vaisseaux-retiniens.pdf',
          },
        ],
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
        href: 'https://github.com/cedrick-tchakonte/deep-learning-labs',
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
        reports: [
          {
            label: { en: 'Skin detection report (PDF)', fr: 'Rapport détection de peau (PDF)' },
            url: '/reports/tp2-detection-de-peau.pdf',
          },
          {
            label: { en: 'Feature matching report (PDF)', fr: 'Rapport appariement de points (PDF)' },
            url: '/reports/tp1-detection-appariement-points.pdf',
          },
        ],
      },
    ],
  },
  {
    name: { en: 'Language models', fr: 'Modèles de langage' },
    projects: [
      {
        title: {
          en: 'Five-legged dogs: do small VLMs miss the anomaly, or see it and ignore it?',
          fr: "Un chien à cinq pattes : les petits VLM ratent-ils l'anomalie, ou la voient-ils sans s'en servir ?",
        },
        description: {
          en: 'Shown a dog with five legs, vision-language models often answer "four": the number they learned from language, not the one in the image (VLMBias, CounterCount). We ask whether Qwen3-VL-2B and Qwen3-VL-4B fail to see the change or see it and still give the usual number, a question earlier work studied for colour and size but not for counting. On the VLMBias counting set we test four preregistered hypotheses: errors follow prior knowledge ("4" rather than "6", binomial test), the model reports the anomaly when asked directly yet ignores it when counting, writing the subject\'s name in the image makes errors worse, and better visual input (background removed, higher resolution) helps more than an instruction to trust the image. Each hypothesis is declared supported, challenged or inconclusive against thresholds fixed in advance, with confidence intervals and a manual check of a sample of outputs.',
          fr: "Face à un chien à cinq pattes, les modèles vision-langage répondent souvent « quatre » : le nombre appris dans le langage, pas celui de l'image (VLMBias, CounterCount). Nous cherchons si Qwen3-VL-2B et Qwen3-VL-4B ne voient pas la modification, ou la voient et donnent quand même le nombre habituel, une question déjà étudiée pour la couleur et la taille mais pas pour le comptage. Sur les questions de comptage de VLMBias, nous testons quatre hypothèses fixées à l'avance : les erreurs suivent le savoir appris (« 4 » plutôt que « 6 », test binomial), le modèle signale l'anomalie quand on l'interroge directement mais l'ignore pour compter, écrire le nom de l'animal dans l'image aggrave les erreurs, et une meilleure entrée visuelle (fond retiré, résolution plus haute) aide plus qu'une consigne de se fier à l'image. Chaque hypothèse est déclarée confirmée, contredite ou non tranchée selon des seuils fixés à l'avance, avec des intervalles de confiance et une vérification manuelle d'un échantillon de réponses.",
        },
        context: {
          en: 'NLP and Large Language Models course, group project, IP Paris, 2026-2027, in progress',
          fr: 'Cours NLP and Large Language Models, projet de groupe, IP Paris, 2026-2027, en cours',
        },
      },
      {
        title: {
          en: 'Decoding strategies and answer bias in a small LLM',
          fr: "Stratégies de décodage et biais de réponse d'un petit LLM",
        },
        description: {
          en: 'Top-k, top-p and beam search implemented for Qwen2.5 (0.5B parameters) and evaluated on an entailment task. The model answered "yes" far too often; a constrained yes/no prompt, an explanation of the task and a few examples (few-shot) reduced that bias.',
          fr: "Top-k, top-p et beam search mis en œuvre pour Qwen2.5 (0,5 milliard de paramètres) et évalués sur une tâche d'implication entre phrases. Le modèle répondait beaucoup trop souvent « oui » ; une question fermée, une explication de la tâche et quelques exemples (few-shot) ont réduit ce biais.",
        },
        context: { en: 'Language Modeling course, IP Paris, 2026, in pairs', fr: 'Cours Language Modeling, IP Paris, 2026, en binôme' },
        href: 'https://github.com/cedrick-tchakonte/language-modeling-labs/tree/main/06-decoding-answer-bias-qwen',
      },
      {
        title: {
          en: 'Fine-tuning BERT for sentiment analysis',
          fr: "Fine-tuning de BERT pour l'analyse de sentiment",
        },
        description: {
          en: 'BERT fine-tuned on SST-2 with the Hugging Face Trainer on GPU, varying the learning rate, the number of epochs, the amount of data and the batch size. The amount of data mattered most.',
          fr: "BERT fine-tuné sur SST-2 avec le Trainer de Hugging Face sur GPU, en faisant varier le taux d'apprentissage, le nombre d'époques, la quantité de données et la taille de lot. C'est la quantité de données qui a compté le plus.",
        },
        context: { en: 'Language Modeling course, IP Paris, 2026, in pairs', fr: 'Cours Language Modeling, IP Paris, 2026, en binôme' },
        href: 'https://github.com/cedrick-tchakonte/language-modeling-labs/tree/main/04-bert-sentiment-sst2',
      },
      {
        title: {
          en: 'Rebuilding a Transformer encoder',
          fr: "Reconstruire l'encodeur d'un Transformer",
        },
        description: {
          en: 'The core of an encoder-only Transformer rebuilt in PyTorch from the original paper: multi-head attention, positional embeddings and encoder blocks.',
          fr: "Le cœur d'un Transformer à encodeur seul reconstruit en PyTorch à partir de l'article d'origine : attention multi-têtes, plongements de position et blocs d'encodeur.",
        },
        context: { en: 'Language Modeling course, IP Paris, 2026, in pairs', fr: 'Cours Language Modeling, IP Paris, 2026, en binôme' },
        href: 'https://github.com/cedrick-tchakonte/language-modeling-labs/tree/main/05-transformer-encoder',
      },
      {
        title: {
          en: 'Statistical and neural language models',
          fr: 'Modèles de langage statistiques et neuronaux',
        },
        description: {
          en: 'n-gram models (add-k smoothing) against small and large LSTMs (PyTorch) on COGS, measuring the mean negative log-likelihood per token (the log of the perplexity) in and out of distribution. All of them degrade when asked to generalize compositionally, the LSTMs included.',
          fr: "Des modèles n-grammes (lissage add-k) face à de petits et grands LSTM (PyTorch) sur COGS, en mesurant la log-vraisemblance négative moyenne par token (le logarithme de la perplexité) dans et hors distribution. Tous se dégradent quand il faut généraliser de façon compositionnelle, LSTM compris.",
        },
        context: { en: 'Language Modeling course, IP Paris, 2026', fr: 'Cours Language Modeling, IP Paris, 2026' },
        href: 'https://github.com/cedrick-tchakonte/language-modeling-labs/tree/main/01-ngram-vs-lstm-cogs',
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
        href: 'https://github.com/cedrick-tchakonte/language-modeling-labs/tree/main/02-char-lstm-poetry',
      },
      {
        title: {
          en: 'Neural machine translation with attention',
          fr: 'Traduction automatique neuronale avec attention',
        },
        description: {
          en: 'A GRU encoder-decoder (PyTorch) that translates English into French, trained with and without attention, with attention maps showing which source words each output word relies on.',
          fr: "Un encodeur-décodeur GRU (PyTorch) qui traduit de l'anglais vers le français, entraîné avec et sans attention, avec des cartes d'attention qui montrent sur quels mots source s'appuie chaque mot produit.",
        },
        context: { en: 'Language Modeling course, IP Paris, 2026', fr: 'Cours Language Modeling, IP Paris, 2026' },
        href: 'https://github.com/cedrick-tchakonte/language-modeling-labs/tree/main/03-seq2seq-translation',
      },
      {
        title: {
          en: 'From n-grams to reward models: five NLP labs',
          fr: "Des n-grammes aux modèles de récompense : cinq TP de NLP",
        },
        description: {
          en: 'Five labs that follow the course: n-gram models with smoothing and interpolation (test perplexity 9.0), text classification and word vectors (PPMI), attention and causal masking in NumPy, pre-training objectives with a classifier on frozen BERT features (68.8% accuracy), and a small reward model with self-consistency voting and a verifier.',
          fr: "Cinq TP qui suivent le cours : modèles n-grammes avec lissage et interpolation (perplexité de test de 9,0), classification de texte et vecteurs de mots (PPMI), attention et masque causal en NumPy, objectifs de pré-entraînement avec un classifieur sur des représentations BERT figées (68,8 % de précision), et un petit modèle de récompense avec vote par auto-cohérence et vérificateur.",
        },
        context: { en: 'NLP and Large Language Models course, IP Paris, 2026', fr: 'Cours NLP and Large Language Models, IP Paris, 2026' },
        href: 'https://github.com/cedrick-tchakonte/language-modeling-labs/tree/main/nlp-llm-course',
      },
    ],
  },
  {
    name: { en: 'Kernel machines', fr: 'Méthodes à noyaux' },
    projects: [
      {
        title: {
          en: 'Fine-tuning a diffusion model with MMD: a critical analysis of MMD-DDM',
          fr: "Affiner un modèle de diffusion avec le MMD : analyse critique de MMD-DDM",
        },
        description: {
          en: 'MMD-DDM (Aiello et al., IEEE Access 2024) fine-tunes a diffusion model with a maximum mean discrepancy loss so that it samples well in very few steps. I reproduce it on CIFAR-10 on a Kaggle T4: at 5 DDIM steps, FID falls from 65.8 to 6.85 ± 0.10 over three seeds. The gain shrinks as the metric moves away from the Inception features used by the loss (−99% KID, −90% FID, −85% with CLIP, −79% with DINOv2), and DINOv2 precision even drops. A 2D toy with an exact denoiser isolates the discretization error and shows how a poor feature space misleads the loss.',
          fr: "MMD-DDM (Aiello et al., IEEE Access 2024) affine un modèle de diffusion avec une perte de maximum mean discrepancy pour qu'il génère de bonnes images en très peu de pas. Je le reproduis sur CIFAR-10 avec un T4 de Kaggle : à 5 pas de DDIM, le FID passe de 65,8 à 6,85 ± 0,10 sur trois graines. Le gain diminue à mesure que la métrique s'éloigne des features d'Inception utilisées par la perte (−99 % en KID, −90 % en FID, −85 % avec CLIP, −79 % avec DINOv2), et la précision mesurée avec DINOv2 baisse même. Un problème jouet en 2D, avec un débruiteur exact, isole l'erreur de discrétisation et montre comment un espace de features pauvre trompe la perte.",
        },
        context: {
          en: 'Kernel Machines course project, IP Paris, 2026-2027, in progress',
          fr: 'Projet du cours Kernel Machines, IP Paris, 2026-2027, en cours',
        },
        papers: [
          {
            label: { en: 'Paper (IEEE Access)', fr: 'Article (IEEE Access)' },
            url: 'https://doi.org/10.1109/ACCESS.2024.3436698',
          },
          {
            label: { en: 'Preprint (arXiv)', fr: 'Prépublication (arXiv)' },
            url: 'https://arxiv.org/abs/2301.07969',
          },
        ],
      },
      {
        title: {
          en: 'Double descent in random-feature kernel regression',
          fr: 'Double descente en régression à noyau par features aléatoires',
        },
        description: {
          en: 'A Gaussian kernel approximated with random Fourier features, the approximation error falling from 0.84 with 10 features to 0.03 with 10,000. Then double descent reproduced on MNIST: the test error peaks when the number of features matches the number of training points, and ridge regularization removes the peak.',
          fr: "Un noyau gaussien approché par des random Fourier features, l'erreur d'approximation passant de 0,84 avec 10 features à 0,03 avec 10 000. Puis la double descente reproduite sur MNIST : l'erreur de test culmine quand le nombre de features égale le nombre de points d'entraînement, et la régularisation ridge fait disparaître ce pic.",
        },
        context: { en: 'Kernel Machines course, IP Paris, 2026', fr: 'Cours Kernel Machines, IP Paris, 2026' },
        href: 'https://github.com/cedrick-tchakonte/kernel-machines-labs/tree/main/03-random-features-double-descent',
      },
      {
        title: {
          en: 'Domain adaptation from MNIST to USPS with MMD',
          fr: 'Adaptation de domaine de MNIST vers USPS par MMD',
        },
        description: {
          en: 'A classifier trained on MNIST, with a maximum mean discrepancy (MMD) penalty that aligns its features with unlabeled USPS images. USPS accuracy rises from 77.4% to 82.8% with the unbiased estimator and 83.5% with the biased one, without a single USPS label. The notebook explains why both estimators give almost the same gradients.',
          fr: "Un classifieur entraîné sur MNIST, avec une pénalité de maximum mean discrepancy (MMD) qui aligne ses représentations sur des images USPS non étiquetées. La précision sur USPS passe de 77,4 % à 82,8 % avec l'estimateur sans biais et à 83,5 % avec l'estimateur biaisé, sans un seul label USPS. Le notebook explique pourquoi les deux estimateurs donnent presque les mêmes gradients.",
        },
        context: { en: 'Kernel Machines course, IP Paris, 2026', fr: 'Cours Kernel Machines, IP Paris, 2026' },
        href: 'https://github.com/cedrick-tchakonte/kernel-machines-labs/tree/main/04-mmd-domain-adaptation',
      },
      {
        title: {
          en: 'Non-crossing quantile regression with operator-valued kernels',
          fr: 'Régression quantile sans croisement par noyaux à valeurs opérateurs',
        },
        description: {
          en: 'Several quantiles learned jointly with an operator-valued kernel, plus a penalty that keeps the quantile curves from crossing. Crossing pairs fall from 13.4% to 3.3%.',
          fr: "Plusieurs quantiles appris ensemble avec un noyau à valeurs opérateurs, plus une pénalité qui empêche les courbes de quantiles de se croiser. Les paires qui se croisent passent de 13,4 % à 3,3 %.",
        },
        context: { en: 'Kernel Machines course, IP Paris, 2026', fr: 'Cours Kernel Machines, IP Paris, 2026' },
        href: 'https://github.com/cedrick-tchakonte/kernel-machines-labs/tree/main/05-non-crossing-quantile-regression',
      },
      {
        title: {
          en: 'Kernel ridge regression, SVR and quantile regression',
          fr: 'Régression ridge à noyau, SVR et régression quantile',
        },
        description: {
          en: 'Kernel ridge regression and support vector regression implemented and compared, then quantile regression with the pinball loss. Kernel ridge reaches a test MSE of 0.69 against 2.49 for SVR, which underfits more as its ε-tube widens.',
          fr: "La régression ridge à noyau et la régression à vecteurs de support implémentées et comparées, puis la régression quantile avec la perte pinball. La ridge à noyau atteint une MSE de test de 0,69, contre 2,49 pour la SVR, qui sous-apprend d'autant plus que son tube ε s'élargit.",
        },
        context: { en: 'Kernel Machines course, IP Paris, 2026', fr: 'Cours Kernel Machines, IP Paris, 2026' },
        href: 'https://github.com/cedrick-tchakonte/kernel-machines-labs/tree/main/02-kernel-regression',
      },
      {
        title: { en: 'Kernel PCA from scratch', fr: 'ACP à noyau de zéro' },
        description: {
          en: 'Kernel PCA derived and implemented from scratch, then applied to the moons and circles datasets with several kernels and bandwidths. The implementation matches scikit-learn to within 4e-13.',
          fr: "L'ACP à noyau démontrée et implémentée de zéro, puis appliquée aux jeux de données moons et circles avec plusieurs noyaux et largeurs de bande. L'implémentation concorde avec scikit-learn à 4e-13 près.",
        },
        context: { en: 'Kernel Machines course, IP Paris, 2026', fr: 'Cours Kernel Machines, IP Paris, 2026' },
        href: 'https://github.com/cedrick-tchakonte/kernel-machines-labs/tree/main/01-kernel-pca',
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
    ],
  },
]
