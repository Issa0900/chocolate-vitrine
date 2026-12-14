export type JacketFace = "vert" | "orange";
export type JacketSize = "S" | "M" | "L" | "XL" | "XXL";

export interface FaceOption {
  id: JacketFace;
  label: string;
  shortLabel: string;
  hex: string;
  heroBlackImage: string;
  studioImage: string;
  campaignImage: string;
  headline: string;
  moodTitle: string;
  moodSummary: string;
  occasions: string[];
}

export interface CloseLookItem {
  id: string;
  title: string;
  summary: string;
  metric?: string;
  image: string;
  imageAlt: string;
  fitMode: "contain" | "cover";
}

export interface GalleryCard {
  id: string;
  tag: string;
  title: string;
  caption: string;
  image: string;
  face: JacketFace;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BRAND_CONFIG = {
  prototypeMode: true,
  prototypeNotice:
    "Aperçu CHOCOLATÉ · Contact direct, stock par taille et règlement à confirmer avant mise en ligne.",
  brandName: "CHOCOLATÉ",
  localProductTitle: "CHOCOLATÉ Réversible",
  availabilityBadge: "En solde · Édition 2-en-1",
  tagline: "Un esprit posé dans un corps posé",
  countryLabel: "Canada",
  tiktokUrl: "https://www.tiktok.com/@yoro.g2",
  product: {
    name: "Veste Réversible Côte d'Ivoire",
    reference: "CI-2EN1",
    priceCad: 100,
    priceFormatted: "100 $ CAD",
    financeLine: "1 seule veste unique · Faces Vert Émeraude et Orange Ivoire incluses",
    description:
      "Deux extérieurs complets réunis dans une seule pièce technique. Passez instantanément du Vert Émeraude à l'Orange Ivoire, avec écusson Éléphant et marquage Côte d'Ivoire au dos sur chaque face.",
    sizes: ["S", "M", "L", "XL", "XXL"] as JacketSize[],
  },
  faces: {
    vert: {
      id: "vert",
      label: "Vert Émeraude",
      shortLabel: "Vert",
      hex: "#076357",
      heroBlackImage: "/images/apple/hero-black-vert.jpg",
      studioImage: "/images/mannequin-vert-aligned.jpg",
      campaignImage: "/images/editorial/campaign-hero-vert.jpg",
      headline: "UNE VESTE. DEUX VISAGES.",
      moodTitle: "Face A · Vert Émeraude",
      moodSummary:
        "Vert profond structuré par des panneaux orange contrastants. Sobre, précis et taillé pour le quotidien au Canada.",
      occasions: [
        "Sorties urbaines et mi-saison",
        "Allure sobre sur pantalon sombre ou denim",
        "Contraste net sur baskets blanches ou vertes",
      ],
    },
    orange: {
      id: "orange",
      label: "Orange Ivoire",
      shortLabel: "Orange",
      hex: "#F26419",
      heroBlackImage: "/images/apple/hero-black-orange.jpg",
      studioImage: "/images/mannequin-orange.jpg",
      campaignImage: "/images/editorial/campaign-hero-orange.jpg",
      headline: "RETOURNEZ. CHANGEZ D'ALLURE.",
      moodTitle: "Face B · Orange Ivoire",
      moodSummary:
        "Orange signature tranché de panneaux émeraude. Retournez la même pièce pour afficher instantanément une présence solaire.",
      occasions: [
        "Jours de match et événements sportifs",
        "Soirées et rassemblements culturels",
        "Pièce forte sur tenue monochrome noire",
      ],
    },
  } satisfies Record<JacketFace, FaceOption>,
  closeLookItems: [
    {
      id: "zip-2en1",
      title: "Construction 2-en-1 réversible",
      summary:
        "Un seul zip central intégral pensé pour basculer proprement d'une face à l'autre. Aucune doublure basique : chaque côté est fini comme un extérieur principal.",
      metric: "2×",
      image: "/images/editorial/campaign-macro-craft.jpg",
      imageAlt: "Gros plan du zip central réversible et de l'écusson Côte d'Ivoire",
      fitMode: "cover",
    },
    {
      id: "face-vert",
      title: "Face A · Vert Émeraude",
      summary:
        "Tissu technique mat vert émeraude, empiècements ergonomiques orange, col montant doublé et poignets élastiqués coupe sport.",
      metric: "100 %",
      image: "/images/apple/hero-black-vert.jpg",
      imageAlt: "Veste réversible face Vert Émeraude isolée sur fond noir",
      fitMode: "contain",
    },
    {
      id: "face-orange",
      title: "Face B · Orange Ivoire",
      summary:
        "Même structure inversée en miroir : orange vif lumineux, panneaux vert émeraude, écusson Éléphant et logo sur la poitrine.",
      metric: "100 %",
      image: "/images/apple/hero-black-orange.jpg",
      imageAlt: "Veste réversible face Orange Ivoire isolée sur fond noir",
      fitMode: "contain",
    },
    {
      id: "dos-signature",
      title: "Signature dos Côte d'Ivoire",
      summary:
        "Dos intégralement uni et lisse, sans bandes ni découpes superflues, signé uniquement par l'inscription blanche arquée CÔTE D'IVOIRE aux épaules sur chaque face.",
      image: "/images/editorial/campaign-back-ivory.jpg",
      imageAlt: "Vue dos de la veste avec le marquage CÔTE D'IVOIRE",
      fitMode: "cover",
    },
    {
      id: "showroom-duo",
      title: "Deux looks, un seul prix",
      summary:
        "Vert Émeraude et Orange Ivoire réunis dans une seule et même veste à 100 $ CAD, sans jamais choisir entre les deux.",
      metric: "100 $",
      image: "/images/showroom-duo.jpg",
      imageAlt: "Les deux faces de la veste réversible présentées côte à côte",
      fitMode: "cover",
    },
  ] satisfies CloseLookItem[],
  galleryCards: [
    {
      id: "gal-vert",
      tag: "Face A",
      title: "Vert Émeraude",
      caption: "Coupe posée et panneaux contrastants en lumière architecturale.",
      image: "/images/editorial/campaign-hero-vert.jpg",
      face: "vert",
    },
    {
      id: "gal-orange",
      tag: "Face B",
      title: "Orange Ivoire",
      caption: "La même veste retournée pour une présence forte.",
      image: "/images/editorial/campaign-hero-orange.jpg",
      face: "orange",
    },
    {
      id: "gal-macro",
      tag: "Finition",
      title: "Zip central & broderie",
      caption: "Transition nette entre émeraude et orange au col.",
      image: "/images/editorial/campaign-macro-craft.jpg",
      face: "vert",
    },
    {
      id: "gal-back",
      tag: "Dos uni",
      title: "Marquage Côte d'Ivoire",
      caption: "Dos épuré et uni signé CÔTE D'IVOIRE en blanc sur chaque face.",
      image: "/images/editorial/campaign-back-ivory.jpg",
      face: "vert",
    },
    {
      id: "gal-duo",
      tag: "Showroom",
      title: "Duo 2-en-1",
      caption: "Une pièce unique, deux vestes complètes.",
      image: "/images/showroom-duo.jpg",
      face: "orange",
    },
  ] satisfies GalleryCard[],
  faq: [
    {
      question: "Est-ce bien une seule veste réversible pour 100 $ CAD ?",
      answer:
        "Oui. Vous achetez un produit unique à 100 $ CAD : la veste est réversible intégralement et inclut automatiquement la face Vert Émeraude et la face Orange Ivoire, avec écusson et marquage dos des deux côtés.",
    },
    {
      question: "Comment réserver et recevoir ma veste au Canada ?",
      answer:
        "Cliquez sur Réserver, sélectionnez votre taille, votre quantité et votre secteur au Canada, puis copiez votre récapitulatif prêt à envoyer sur TikTok CHOCOLATÉ pour confirmer la remise en main propre ou l'expédition.",
    },
    {
      question: "Quelles tailles sont disponibles ?",
      answer:
        "Les tailles proposées vont du S au XXL (sous réserve de confirmation de stock en direct). Utilisez le sélecteur de coupe ci-dessous pour identifier votre taille en quelques secondes.",
    },
    {
      question: "CHOCOLATÉ est-il affilié à Puma ?",
      answer:
        "Non. CHOCOLATÉ propose cette sélection indépendamment au Canada et n'est pas une boutique officielle de Puma ni de la Fédération Ivoirienne de Football.",
    },
    {
      question: "Comment entretenir la veste réversible ?",
      answer:
        "Lavage délicat à l'eau froide fermeture éclair fermée, sans javellisant, puis séchage à l'air libre sur cintre pour préserver les teintes et les marquages des deux faces.",
    },
  ] satisfies FaqItem[],
};
