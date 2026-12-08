import type { StoreMessages } from "./en";
import { contactPageFa } from "./contact-fa";
import { foundersPageFa } from "./founders-fa";
import { historyPageFa } from "./history-fa";
import { missionPageFa } from "./mission-fa";

export const storeMessagesFa = {
  meta: {
    title: "گالری راحیل — جواهرات فاخر",
    description:
      "جواهرات لوکس با روحی مدرن و رترو. کلکسیون‌ها، تازه‌ها و قطعات سفارشی از کارگاه اصفهان.",
  },
  landing: {
    hero: {
      eyebrow: "",
      titleLead: "هر انسان",
      titleAccent: "یک گوهر",
      body: "راحیل، جایگاهی برای تلاقی  انسان، گوهر، زیور و معنا",
      exploreShop: "ورود به فروشگاه",
      categories: "دسته بندی محصولات",
      footnote: "ایران، اصفهان، فرحناکیان، گالری راحیل",
      imageAlt: "سولیتر ژوزفین اِگرت — مرجع شومه",
    },
    marquee: [
      "جواهر فاخر",
      "گوهر سنگ های ناب",
      "روایت های منحصر به فرد",
      "میراثی از نصف جهان",
      "بیش از نیم قرن تجریه",
      "گالری راحیل",
    ],
    collections: {
      eyebrow: "",
      title: "عناوین برگزیده",
      viewAll: "مشاهده همه",
      titles: {
        josephine: " افسونگر",
        beeDeChaumet: " چشم نواز و ناز",
        liens: "در فضایی ماندگار",
      },
      subtitles: {
        josephine: "زیور",
        beeDeChaumet: "گوهر",
        liens: "تجربه و معنا",
      },
    },
    arrivals: {
      eyebrow: "",
      title: "سنگ های خاص ",
      shopAll: "سنگ ماه تولدت رو پیدا کن ",
      viewPiece: "مشاهده سنگ",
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
        silverTurquoiseRing: "فیروزه نیشابوری",
        turquoiseGoldPendant: " جاسپر خالدار",
        goldBlueStoneRing: "رودونیت طییعی",
        turquoisePearlEarrings: "گرانیت آزوریت",
      },
    },
    editorial: {
      eyebrow: "هنر اصیل",
      quote:
        "«میراث خانوادگی در خلق جواهر»",
      body: "داستان ما حدود هشت دهه پیش، در قلب بازار طلا و جواهر اصفهان آغاز شد؛ زمانی که پدر بزرگمان میرزا رضا فرحناکیان به همراه برادران، فعالیت خود را در عرصه طلا، نقره و جواهر در بازار زرگر های اصفهان آغاز کرد...",
      cta: "تاریخچه ما",
      imageAlt: "تصویر سردبیری جواهرات فاخر",
    },
    journal: {
      eyebrow: "",
      title: "از داستان پردازی تا خلق پدیده هنری",
      posts: {
        goldAndLight: {
          title: "جرقه ایده",
          excerpt: "",
          date: "",
        },
        stoneSelection: {
          title: "طراحی",
          excerpt: "",
          date: "",
        },
        atelierNotes: {
          title: "ساخت",
          excerpt: "",
          date: "",
        },
      },
    },
  },
  about: {
    stripTitle: "درباره ما",
    stripEyebrow: "گالری راحیل",
    stripLede:
      "میراثی از بازار اصفهان، نگاهی معاصر به گوهر، هنر و انسان.",
    pending: "متن و تصویر این صفحه هنوز اضافه نشده است.",
    continueLabel: "ادامه",
    pages: {
      history: historyPageFa,
      founders: foundersPageFa,
      mission: missionPageFa,
      clients: {
        metaTitle: "مشتریان برتر — گالری راحیل",
        metaDescription: "میهمانان و مشتریان گالری راحیل.",
        title: "مشتریان برتر",
        headline: "میهمانانی از سراسر جهان",
        subtitle: "لحظه‌هایی از دیدار، اعتماد و پیوند میان فرهنگ‌ها",
        heroAlt: "میهمانان گالری راحیل",
        intro: [
          "گالری راحیل میزبان چهره‌ها، هنرمندان، بازرگانان و دوستانی از فرهنگ‌ها و کشورهای گوناگون بوده است.",
          "هر بازدید، فرصتی برای گفت‌وگو، معرفی هنر ایرانی و ساختن پیوندهایی فراتر از معامله است.",
        ],
        collageAlt: "کلاژ سه عکس",
      },
      contact: contactPageFa,
    },
  },
} satisfies StoreMessages;
