import type { Locale } from "@/lib/types";

export type ShowcaseItem = {
  title: string;
  description: string;
  items?: readonly string[];
  image?: string;
};

type ShowcaseCopy = {
  categories: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    indexLabel: string;
    groupsLabel: string;
    groupsTitle: string;
    groupsIntro: string;
    groupCta: string;
    groups: readonly ShowcaseItem[];
    jewelryLabel: string;
    jewelryTitle: string;
    jewelryIntro: string;
    jewelryTypes: readonly string[];
    ctaEyebrow: string;
    ctaTitle: string;
    ctaBody: string;
    ctaLabel: string;
  };
  services: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    indexLabel: string;
    servicesLabel: string;
    servicesTitle: string;
    items: readonly ShowcaseItem[];
    processLabel: string;
    processTitle: string;
    process: readonly { title: string; body: string }[];
    ctaEyebrow: string;
    ctaTitle: string;
    ctaBody: string;
    ctaLabel: string;
  };
};

const fa: ShowcaseCopy = {
  categories: {
    metaTitle: "دسته‌بندی محصولات — گالری راحیل",
    metaDescription:
      "گوهرسنگ‌های قیمتی و نیمه‌قیمتی، زیورآلات ترکیبی با سنگ و هدایای سنگی گالری راحیل.",
    eyebrow: "گنجینه راحیل",
    title: "هر سنگ، آغاز یک داستان",
    intro:
      "مجموعه‌ای انتخاب‌شده از گوهرسنگ‌ها، زیورآلات و هدایای هنری؛ از نمونه‌های کمیاب کلکسیونی تا آثاری که برای یک نفر ساخته می‌شوند.",
    indexLabel: "راهنمای مجموعه",
    groupsLabel: "دسته‌بندی محصولات",
    groupsTitle: "سه جهان، یک زبان مشترک",
    groupsIntro: "از زیبایی طبیعی گوهر تا هنر ساخت و لذت هدیه‌دادن؛ دنیای خود را در گنجینهٔ راحیل پیدا کنید.",
    groupCta: "بازدید از این کالکشن",
    groups: [
      {
        title: "گوهرسنگ‌ها",
        description:
          "گزیده‌ای کارشناسی‌شده از سنگ‌های طبیعی با اصالت، رنگ و شخصیت منحصربه‌فرد.",
        items: [
          "گوهرسنگ‌های قیمتی",
          "گوهرسنگ‌های نیمه‌قیمتی",
          "گوهرسنگ‌های کمیاب و کلکسیونی",
          "بندهای سنگی",
        ],
        image: "/Cervices-Ctg/Gemini_Generated_Image_96z9qt96z9qt96z9.jpg",
      },
      {
        title: "زیورآلات ترکیبی با سنگ",
        description:
          "پیوند هنر دست، فلزات ارزشمند و گوهرهایی که برای هر طراحی به‌دقت انتخاب می‌شوند.",
        items: ["طلا و گوهرسنگ‌ها", "نقره و گوهرسنگ‌ها"],
        image: "/Cervices-Ctg/Gemini_Generated_Image_8ehxzs8ehxzs8ehx.jpg",
      },
      {
        title: "هدایای ترکیبی با سنگ",
        description:
          "هدایایی شخصی و ماندگار که معنا، زیبایی و طبیعت را در یک اثر جمع می‌کنند.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_bqesrubqesrubqes.jpg",
      },
    ],
    jewelryLabel: "فرم و کاربرد",
    jewelryTitle: "انواع زیورها",
    jewelryIntro:
      "از ظریف‌ترین جزئیات تا قطعات شاخص؛ هر فرم می‌تواند متناسب با سنگ، فلز و داستان شما بازطراحی شود.",
    jewelryTypes: [
      "تاج و نیم‌تاج",
      "سنجاق سر و حلقهٔ مو",
      "گوشواره و گوش‌بند",
      "گردنبند، مدال و تورک",
      "زنجیرها",
      "ست کامل و نیم‌ست",
      "بازوبند",
      "دستبند، بنگل، النگو و مچ‌بند",
      "حلقه و انگشتر",
      "ساعت",
      "کمربند",
      "خلخال و پابند",
      "انواع پرسینگ ها",
      "گل سینه و سنجاق سینه",
      "  گیرهٔ کراوات و دکمهٔ سرآستین",
      "دیگر اکسسوری ها",
    ],
    ctaEyebrow: "ساخته‌شده برای شما",
    ctaTitle: "گوهر خود را پیدا کنید",
    ctaBody: "",
    ctaLabel: "ورود به فروشگاه",
  },
  services: {
    metaTitle: "خدمات — گالری راحیل",
    metaDescription:
      "خدمات پژوهشی، آموزشی، تجاری، تولید گوهرسنگ و طراحی زیورآلات و هدایای ترکیبی با سنگ.",
    eyebrow: "دانش، هنر، تجارت",
    title: "از شناخت گوهر تا خلق اثر",
    intro:
      "تخصص ما، ساخت اثری است که امتداد وجودی شماست.",
    indexLabel: "حوزه‌های تخصص",
    servicesLabel: "",
    servicesTitle: "خدمات ما",
    items: [
      {
        title: "پژوهش و آموزش‌های علمی جواهرشناسی و گوهرسنگ‌ها",
        description:
          "انتقال دانش کاربردی و به‌روز برای شناخت علمی، ارزیابی و انتخاب آگاهانهٔ گوهرسنگ‌ها.",
        image: "/Cervices-Ctg/IMG_20250828_125056_476.jpg",
      },
      {
        title: "خدمات تجاری و بازرگانی حوزهٔ جواهرسنگ‌ها",
        description:
          "همراهی تخصصی در شناسایی فرصت‌ها، تأمین، توسعهٔ بازار و ایجاد ارتباطات معتبر تجاری.",
        image: "/landing/rahil-gallery-front.jpg",
      },
      {
        title: "تولید و توزیع سنگ‌های قیمتی و نیمه‌قیمتی",
        description:
          "تأمین و عرضهٔ گزیده‌ای از سنگ‌های طبیعی با تمرکز بر کیفیت و اصالت.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_ivkwqoivkwqoivkw.jpg",
      },
      {
        title: "طراحی و ساخت انواع زیورآلات ترکیبی با سنگ",
        description:
          "از تبدیل ایده به پدیده ای منحصربه‌فرد و فاخر با هنر دست و انتخاب دقیق سنگ.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_t7mg54t7mg54t7mg.jpg",
      },
      {
        title: "طراحی و تولید هدایای ترکیبی با سنگ",
        description:
          "خلق هدایای شخصی یا سازمانی که با ترکیب سنگ های دکوراتیو.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_w9ghwrw9ghwrw9gh.jpg",
      },
    ],
    processLabel: "شروع همکاری",
    processTitle: "از ایده تا نتیجه",
    process: [
      {
        title: "نیاز و  اولویت سنجی",
        body: "انتظارات شما را با دقت بررسی می‌کنیم.",
      },
      {
        title: "پیشنهاد تخصصی",
        body: "بهترین مسیر و راهکار اجرایی را ارائه می‌کنیم.",
      },
      {
        title: "اجرا و ساخت ایده",
        body: "با هم تا گام نهایی پیش می‌رویم.",
      },
      {
        title: "همراهی",
        body: "تا زیور همراه شماست با شما هستیم",
      },
    ],
    ctaEyebrow: "",
    ctaTitle: "دربارهٔ پروژه‌تان با ما صحبت کنید",
    ctaBody:
      "از ایده های شما استقبال میکنیم",
    ctaLabel: "تماس با راحیل",
  },
};

const en: ShowcaseCopy = {
  categories: {
    metaTitle: "Product Categories — Rahil Gallery",
    metaDescription:
      "Precious and semi-precious gemstones, stone-set jewelry, and distinctive stone gifts by Rahil Gallery.",
    eyebrow: "The Rahil treasury",
    title: "Every stone begins a story",
    intro:
      "A considered collection of gemstones, jewelry, and artful gifts—from rare collector specimens to pieces created for one person alone.",
    indexLabel: "Collection guide",
    groupsLabel: "Product categories",
    groupsTitle: "Three worlds, one language",
    groupsIntro: "From the beauty of a natural gemstone to the art of making and giving. Find your world within the Rahil treasury.",
    groupCta: "View this collection",
    groups: [
      {
        title: "Gemstones",
        description:
          "Expertly selected natural stones, each with a singular provenance, color, and character.",
        items: [
          "Precious gemstones",
          "Semi-precious gemstones",
          "Rare and collectible gemstones",
          "Gemstone bead strands",
        ],
        image: "/Cervices-Ctg/Gemini_Generated_Image_96z9qt96z9qt96z9.jpg",
      },
      {
        title: "Stone-set jewelry",
        description:
          "The meeting of handcraft, precious metals, and gemstones chosen specifically for each design.",
        items: ["Gold and gemstones", "Silver and gemstones"],
        image: "/Cervices-Ctg/Gemini_Generated_Image_8ehxzs8ehxzs8ehx.jpg",
      },
      {
        title: "Gifts featuring gemstones",
        description:
          "Personal, enduring gifts that bring meaning, beauty, and the natural world into one object.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_bqesrubqesrubqes.jpg",
      },
    ],
    jewelryLabel: "Form & function",
    jewelryTitle: "Jewelry types",
    jewelryIntro:
      "From the finest detail to a statement piece, every form can be reimagined around your stone, metal, and story.",
    jewelryTypes: [
      "Crowns and tiaras",
      "Hair pins and hair rings",
      "Earrings and ear cuffs",
      "Necklaces, pendants, and torcs",
      "Chains",
      "Full and demi-parures",
      "Armlets",
      "Bracelets, bangles, and wristlets",
      "Bands and rings",
      "Watches",
      "Belts",
      "Anklets",
      "Body piercing jewelry",
      "Brooches and pins",
      "Tie clips and cufflinks",
      "Other accessories",
    ],
    ctaEyebrow: "Made for you",
    ctaTitle: "Find your gem",
    ctaBody: "",
    ctaLabel: "Enter the shop",
  },
  services: {
    metaTitle: "Services — Rahil Gallery",
    metaDescription:
      "Gemological research, education, trade, gemstone production, jewelry design, and gifts featuring gemstones.",
    eyebrow: "Knowledge, art, and trade",
    title: "From understanding a gem to creating a jewel",
    intro:
      "We specialize in creating pieces that become an extension of who you are.",
    indexLabel: "Areas of expertise",
    servicesLabel: "",
    servicesTitle: "Our services",
    items: [
      {
        title: "Research and education in gemology and gemstone science",
        description:
          "Current, practical knowledge for scientific identification, evaluation, and informed gemstone selection.",
        image: "/Cervices-Ctg/IMG_20250828_125056_476.jpg",
      },
      {
        title: "Gemstone trade and commercial services",
        description:
          "We help you identify opportunities, source gemstones, develop markets, and build trusted business relationships.",
        image: "/landing/rahil-gallery-front.jpg",
      },
      {
        title: "Precious and semi-precious stone production & distribution",
        description:
          "We source and supply selected natural stones with a focus on quality and authenticity.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_ivkwqoivkwqoivkw.jpg",
      },
      {
        title: "Design and creation of stone-set jewelry",
        description:
          "We turn your idea into a one-of-a-kind piece of fine jewelry through skilled craftsmanship and careful gemstone selection.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_t7mg54t7mg54t7mg.jpg",
      },
      {
        title: "Design and production of gifts featuring gemstones",
        description:
          "We create personal and corporate gifts incorporating decorative stones.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_w9ghwrw9ghwrw9gh.jpg",
      },
    ],
    processLabel: "Getting started",
    processTitle: "From idea to finished piece",
    process: [
      {
        title: "Your needs and priorities",
        body: "We listen closely to understand your expectations.",
      },
      {
        title: "Expert proposal",
        body: "We recommend the best approach and explain how to put it into practice.",
      },
      {
        title: "Bringing your idea to life",
        body: "We work with you through every step to completion.",
      },
      {
        title: "Ongoing support",
        body: "We’re here for you for as long as you own your jewelry.",
      },
    ],
    ctaEyebrow: "",
    ctaTitle: "Tell us about your project",
    ctaBody:
      "We welcome your ideas.",
    ctaLabel: "Contact Rahil",
  },
};

export function getShowcaseCopy(locale: Locale) {
  return locale === "fa" ? fa : en;
}
