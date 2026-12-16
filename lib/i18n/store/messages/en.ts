import { contactPageEn } from "./contact-en";
import { foundersPageEn } from "./founders-en";
import { historyPageEn } from "./history-en";
import { missionPageEn } from "./mission-en";

export const storeMessagesEn = {
  meta: {
    title: "Rahil Gallery — Fine Jewelry",
    description:
      "Modern retro luxury jewelry. Discover collections, new arrivals, and bespoke pieces from our Isfahan atelier.",
  },
  landing: {
    hero: {
      eyebrow: "",
      titleLead: "Every person",
      titleAccent: "is a gem",
      body: "Rahil brings people, gemstones, jewelry, and meaning together.",
      exploreShop: "Enter the shop",
      categories: "Product categories",
      footnote: "Rahil Gallery · Farahnakian · Isfahan, Iran",
      imageAlt: "Joséphine Aigrette solitaire — Chaumet reference",
    },
    marquee: [
      "Fine jewelry",
      "Exceptional gemstones",
      "One-of-a-kind stories",
      "A legacy from Isfahan, “Half the World”",
      "Over half a century of experience",
      "Rahil Gallery",
    ],
    collections: {
      eyebrow: "",
      title: "Selected highlights",
      viewAll: "View all",
      titles: {
        josephine: "Enchanting",
        beeDeChaumet: "Delicate and captivating",
        liens: "In a timeless setting",
      },
      subtitles: {
        josephine: "Jewelry",
        beeDeChaumet: "Gemstones",
        liens: "Experience and meaning",
      },
    },
    arrivals: {
      eyebrow: "",
      title: "Exceptional gemstones",
      shopAll: "Find your birthstone",
      viewPiece: "View gemstone",
      availability: {
        in_stock: "",
        made_to_order: "",
        out_of_stock: "",
      },
      materials: {
        silverTurquoiseRing: "",
        turquoiseGoldPendant: "",
        goldBlueStoneRing: "",
        turquoisePearlEarrings: "",
      },
      products: {
        silverTurquoiseRing: "Neyshabur turquoise",
        turquoiseGoldPendant: "Spotted jasper",
        goldBlueStoneRing: "Natural rhodonite",
        turquoisePearlEarrings: "Azurite granite",
      },
    },
    editorial: {
      eyebrow: "Authentic craftsmanship",
      quote:
        "“A family legacy of jewelry making”",
      body: "Our story began nearly eight decades ago in the heart of Isfahan’s gold and jewelry bazaar. There, in the Goldsmiths’ Bazaar, our grandfather Mirza Reza Farahnakian and his brothers began working in gold, silver, and jewelry…",
      cta: "Our history",
      imageAlt: "Editorial photograph of fine jewelry",
    },
    journal: {
      eyebrow: "",
      title: "From storytelling to a work of art",
      posts: {
        goldAndLight: {
          title: "The spark of an idea",
          excerpt: "",
          date: "",
        },
        stoneSelection: {
          title: "Design",
          excerpt: "",
          date: "",
        },
        atelierNotes: {
          title: "Craftsmanship",
          excerpt: "",
          date: "",
        },
      },
    },
  },
  about: {
    stripTitle: "About us",
    stripEyebrow: "Rahil Gallery",
    stripLede:
      "Rooted in Isfahan’s bazaar, we bring a contemporary perspective to gemstones, art, and the people behind them.",
    pending: "Text and pictures for this page have not been added yet.",
    continueLabel: "Continue",
    pages: {
      history: historyPageEn,
      founders: foundersPageEn,
      mission: missionPageEn,
      clients: {
        metaTitle: "Distinguished Clients — Rahil Gallery",
        metaDescription: "Guests and clients of Rahil Gallery.",
        title: "Distinguished Clients",
        headline: "Guests from around the world",
        subtitle: "Moments of meeting, trust, and connection across cultures",
        heroAlt: "Guests of Rahil Gallery",
        intro: [
          "Rahil Gallery has welcomed prominent figures, artists, traders, and friends from many cultures and countries.",
          "Every visit is a chance for conversation, for sharing Iranian art, and for building ties that go beyond a transaction.",
        ],
        collageAlt: "A collage of three photographs",
      },
      contact: contactPageEn,
    },
  },
} as const;

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

export type StoreMessages = Widen<typeof storeMessagesEn>;
