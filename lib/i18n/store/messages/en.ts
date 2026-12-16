import { contactPageEn } from "./contact-en";
import { foundersPageEn } from "./founders-en";
import { historyPageEn } from "./history-en";
import { missionPageEn } from "./mission-en";

export const storeMessagesEn = {
  meta: {
    title: "Rahil Gallery — Fine Jewelry",
    description:
      "Luxury jewelry with a modern and retro spirit. Explore collections, new arrivals, and custom pieces from our Isfahan workshop.",
  },
  landing: {
    hero: {
      eyebrow: "",
      titleLead: "Every Person,",
      titleAccent: "a Gem",
      body: "Rahil is where people, gemstones, jewelry, and meaning come together.",
      exploreShop: "Enter the Shop",
      categories: "Product Categories",
      footnote: "Rahil Gallery · Farahnakian · Isfahan, Iran",
      imageAlt: "Joséphine Aigrette solitaire — Chaumet reference",
    },
    marquee: [
      "Fine Jewelry",
      "Exceptional Gemstones",
      "Unique Stories",
      "A Legacy from Isfahan, Half the World",
      "Over Half a Century of Experience",
      "Rahil Gallery",
    ],
    collections: {
      eyebrow: "",
      title: "Selected Highlights",
      viewAll: "View All",
      titles: {
        josephine: "Enchanting",
        beeDeChaumet: "Captivating and Graceful",
        liens: "In a Timeless Setting",
      },
      subtitles: {
        josephine: "Jewelry",
        beeDeChaumet: "Gemstones",
        liens: "Experience and Meaning",
      },
    },
    arrivals: {
      eyebrow: "",
      title: "Exceptional Gemstones",
      shopAll: "Find Your Birthstone",
      viewPiece: "Discover the Gemstone",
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
        silverTurquoiseRing: "Nishapur Turquoise",
        turquoiseGoldPendant: "Spotted Jasper",
        goldBlueStoneRing: "Natural Rhodonite",
        turquoisePearlEarrings: "Azurite Granite",
      },
    },
    editorial: {
      eyebrow: "Authentic Craftsmanship",
      quote:
        "“A Family Legacy of Jewelry Making”",
      body: "Our story began nearly eight decades ago, in the heart of Isfahan’s gold and jewelry bazaar, when our grandfather, Mirza Reza Farahnakian, and his brothers began working in gold, silver, and jewelry in the city’s Goldsmiths’ Bazaar…",
      cta: "Our History",
      imageAlt: "An editorial photograph of fine jewelry",
    },
    journal: {
      eyebrow: "",
      title: "From Storytelling to a Work of Art",
      posts: {
        goldAndLight: {
          title: "The Spark of an Idea",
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
    stripTitle: "About Us",
    stripEyebrow: "Rahil Gallery",
    stripLede:
      "Rooted in Isfahan’s bazaar, Rahil brings a contemporary perspective to gemstones, art, and the human experience.",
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
        headline: "Guests from Around the World",
        subtitle: "Moments of Connection, Trust, and Cultural Exchange",
        heroAlt: "Guests of Rahil Gallery",
        intro: [
          "Rahil Gallery has welcomed public figures, artists, merchants, and friends from many cultures and countries.",
          "Every visit offers an opportunity for conversation, sharing Iranian art, and building connections that extend beyond a transaction.",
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
