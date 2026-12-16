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
      "Precious and semi-precious gemstones, gemstone jewelry, and gifts featuring gemstones from Rahil Gallery.",
    eyebrow: "The Rahil Treasury",
    title: "Every Stone Begins a Story",
    intro:
      "A selected collection of gemstones, jewelry, and artistic gifts, from rare collectible specimens to pieces created for one person.",
    indexLabel: "Collection guide",
    groupsLabel: "Product Categories",
    groupsTitle: "Three Worlds, One Shared Language",
    groupsIntro: "From the natural beauty of a gem to the art of craftsmanship and the pleasure of giving, find your world in the Rahil Treasury.",
    groupCta: "View this collection",
    groups: [
      {
        title: "Gemstones",
        description:
          "An expertly selected range of authentic natural gemstones, each with its own color and character.",
        items: [
          "Precious Gemstones",
          "Semi-Precious Gemstones",
          "Rare and Collectible Gemstones",
          "Gemstone Strands",
        ],
        image: "/Cervices-Ctg/Gemini_Generated_Image_96z9qt96z9qt96z9.jpg",
      },
      {
        title: "Gemstone Jewelry",
        description:
          "Hand craftsmanship, precious metals, and gemstones carefully chosen for each design come together.",
        items: ["Gold and Gemstones", "Silver and Gemstones"],
        image: "/Cervices-Ctg/Gemini_Generated_Image_8ehxzs8ehxzs8ehx.jpg",
      },
      {
        title: "Gifts Featuring Gemstones",
        description:
          "Personal, lasting gifts that bring meaning, beauty, and nature together in one piece.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_bqesrubqesrubqes.jpg",
      },
    ],
    jewelryLabel: "Form and Function",
    jewelryTitle: "Jewelry Types",
    jewelryIntro:
      "From the finest detail to a statement piece, every form can be reimagined around your stone, metal, and story.",
    jewelryTypes: [
      "Crowns and Tiaras",
      "Hairpins and Hair Rings",
      "Earrings and Ear Cuffs",
      "Necklaces, Pendants, and Torcs",
      "Chains",
      "Full and Partial Jewelry Sets",
      "Armlets",
      "Bracelets, Bangles, and Wristbands",
      "Bands and Rings",
      "Watches",
      "Belts",
      "Anklets",
      "Body Piercing Jewelry",
      "Brooches and Pins",
      "Tie Clips and Cufflinks",
      "Other Accessories",
    ],
    ctaEyebrow: "Made for You",
    ctaTitle: "Find Your Gem",
    ctaBody: "",
    ctaLabel: "Enter the Shop",
  },
  services: {
    metaTitle: "Services — Rahil Gallery",
    metaDescription:
      "Research, education, trade, gemstone production, and the design of gemstone jewelry and gifts featuring gemstones.",
    eyebrow: "Knowledge, Art, and Commerce",
    title: "From Understanding a Gem to Creating a Work of Art",
    intro:
      "We specialize in creating pieces that become an extension of who you are.",
    indexLabel: "Areas of expertise",
    servicesLabel: "",
    servicesTitle: "Our Services",
    items: [
      {
        title: "Gemological Research and Education",
        description:
          "We share practical, up-to-date knowledge to support the scientific identification, evaluation, and informed selection of gemstones.",
        image: "/Cervices-Ctg/IMG_20250828_125056_476.jpg",
      },
      {
        title: "Gemstone Trade and Commercial Services",
        description:
          "We provide expert guidance in identifying opportunities, sourcing gemstones, developing markets, and establishing trusted business relationships.",
        image: "/landing/rahil-gallery-front.jpg",
      },
      {
        title: "Production and Distribution of Precious and Semi-Precious Gemstones",
        description:
          "We source and supply a carefully selected range of natural gemstones, with an emphasis on quality and authenticity.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_ivkwqoivkwqoivkw.jpg",
      },
      {
        title: "Design and Creation of Gemstone Jewelry",
        description:
          "We transform ideas into distinctive pieces of fine jewelry through skilled craftsmanship and the careful selection of gemstones.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_t7mg54t7mg54t7mg.jpg",
      },
      {
        title: "Design and Production of Gifts Featuring Gemstones",
        description:
          "We create personal and corporate gifts incorporating decorative stones.",
        image: "/Cervices-Ctg/Gemini_Generated_Image_w9ghwrw9ghwrw9gh.jpg",
      },
    ],
    processLabel: "Getting Started",
    processTitle: "From Idea to Realization",
    process: [
      {
        title: "Understanding Your Needs and Priorities",
        body: "We carefully consider your expectations.",
      },
      {
        title: "Expert Recommendations",
        body: "We recommend the most suitable approach and a practical plan to bring it to life.",
      },
      {
        title: "Bringing Your Idea to Life",
        body: "We work alongside you through every step of the process.",
      },
      {
        title: "Ongoing Support",
        body: "We are here for you for as long as your jewelry is part of your life.",
      },
    ],
    ctaEyebrow: "",
    ctaTitle: "Tell Us About Your Project",
    ctaBody:
      "We welcome your ideas.",
    ctaLabel: "Contact Rahil",
  },
};

export function getShowcaseCopy(locale: Locale) {
  return locale === "fa" ? fa : en;
}
