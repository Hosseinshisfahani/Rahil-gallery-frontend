"use client";

import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import type { StoreMessages } from "@/lib/i18n/store";
import { localePath } from "@/lib/store-navigation";
import type { Locale } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { AvailabilityStatus } from "./catalog";
import { Container } from "./store-layout";

type LandingCopy = StoreMessages["landing"];


const landingCollections = [
  {
    slug: "josephine",
    titleKey: "josephine",
    subtitleKey: "josephine",
    path: "/shop",
    imageUrl: "/landing/layer1.jpg",
    size: "large",
  },
  {
    slug: "bee-de-chaumet",
    titleKey: "beeDeChaumet",
    subtitleKey: "beeDeChaumet",
    path: "/shop",
    imageUrl: "/landing/rahil-pearl-pendant.webp",
    size: "small",
  },
  {
    slug: "liens",
    titleKey: "liens",
    subtitleKey: "liens",
    path: "/shop",
    imageUrl: "/landing/internal-collection.png",
    size: "small",
  },
] as const;

const landingProducts: readonly {
  path: string;
  titleKey: keyof LandingCopy["arrivals"]["products"];
  imageUrl: string;
  availability: AvailabilityStatus;
}[] = [
  {
    path: "/shop/josephine-aigrette",
    titleKey: "silverTurquoiseRing",
    imageUrl: "/landing/Gemini_Generated_Image_tkjtt2tkjtt2tkjt.jpeg",
    availability: "made_to_order",
  },
  {
    path: "/shop/josephine-eclat-floral",
    titleKey: "turquoiseGoldPendant",
    imageUrl: "/landing/Gemini_Generated_Image_odt0i4odt0i4odt0.jpg",
    availability: "in_stock",
  },
  {
    path: "/shop/josephine-amour",
    titleKey: "goldBlueStoneRing",
    imageUrl: "/landing/Gemini_Generated_Image_a2aofya2aofya2ao.jpg",
    availability: "in_stock",
  },
  {
    path: "/shop/bee-de-chaumet",
    titleKey: "turquoisePearlEarrings",
    imageUrl: "/landing/Gemini_Generated_Image_9y9muq9y9muq9y9m.jpg",
    availability: "made_to_order",
  },
] as const;

const landingJournalPosts = [
  {
    path: "/journal/gold-and-light",
    postKey: "goldAndLight",
    imageUrl: "/landing/journal-turquoise-crown.webp",
  },
  {
    path: "/journal/stone-selection",
    postKey: "stoneSelection",
    imageUrl: "/landing/journal-layered-necklaces.webp",
  },
  {
    path: "/journal/atelier-notes",
    postKey: "atelierNotes",
    imageUrl: "/landing/IMG_20220320_200053_830.jpg",
  },
] as const;

const landingHeroImage = "/landing/logo.jpg";

const landingEditorialImage =
  "/landing/rahil-gallery-hero.jpg";



/* ### helper functions ### */

function isRemote(src: ImageProps["src"]) {
  return (
    typeof src === "string" &&
    (src.startsWith("http://") || src.startsWith("https://"))
  );
}

export function LandingImage({
  src,
  alt = "",
  className,
  fill,
  sizes,
  priority,
  unoptimized,
  ...rest
}: ImageProps) {
  if (isRemote(src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src as string}
        alt={alt}
        sizes={sizes}
        referrerPolicy="no-referrer"
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn(fill && "absolute inset-0 size-full object-cover", className)}
        {...rest}
      />
    );
  }

  const isSvg = typeof src === "string" && src.endsWith(".svg");
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      priority={priority}
      className={className}
      unoptimized={unoptimized ?? isSvg}
      {...rest}
    />
  );
}

export function Landing({
  locale,
  copy,
}: {
  locale: Locale;
  copy: LandingCopy;
}) {
  return (
    <>
      <LandingHero locale={locale} copy={copy.hero} />
      <LandingMarquee items={copy.marquee} />
      <LandingCollections locale={locale} copy={copy.collections} />
      <LandingNewArrivals locale={locale} copy={copy.arrivals} />
      <LandingEditorial locale={locale} copy={copy.editorial} />
      <LandingJournal locale={locale} copy={copy.journal} />
    </>
  );
}

function LandingHero({
  locale,
  copy,
}: {
  locale: Locale;
  copy: LandingCopy["hero"];
}) {
  return (
    <section className="landing-hero relative overflow-hidden pt-[var(--header-height)] lg:min-h-[88vh]">
      <div className="landing-hero-inner relative z-[2] mx-auto grid max-w-[96rem] gap-6 px-4 pb-10 pt-7 sm:px-6 sm:pt-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center md:gap-8 md:px-8 md:pb-14 lg:grid-cols-2 lg:gap-12 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="landing-hero-copy flex min-w-0 flex-col gap-5 lg:gap-10">
          <span className="landing-mono landing-stagger-1 landing-text-primary empty:hidden lg:empty:block">
            {copy.eyebrow}
          </span>
          <h1 className="landing-display landing-hero-title landing-stagger-2 font-bold">
            {copy.titleLead}
            <br />
            <span className="landing-text-gold">{copy.titleAccent}</span>
          </h1>
          <p className="landing-hero-body landing-stagger-3 max-w-md leading-relaxed text-[var(--landing-muted)]">
            {copy.body}
          </p>
          <div className="landing-hero-actions landing-stagger-3 grid grid-cols-2 gap-3 lg:mt-20 lg:flex lg:flex-wrap lg:gap-4">
            <Link href={localePath(locale, "/shop")} className="landing-pill landing-pill-primary">
              {copy.exploreShop}
            </Link>
            <Link href={localePath(locale, "/categories")} className="landing-pill landing-pill-outline">
              {copy.categories}
            </Link>
          </div>
          <p className="landing-mono landing-stagger-3 text-[var(--landing-muted)] lg:-translate-x-22!">
            {copy.footnote}
          </p>
        </div>

        <div className="landing-hero-media relative mx-auto w-full max-w-[20rem] md:max-w-none">
          <div className="landing-card relative aspect-[4/3] w-full overflow-hidden md:aspect-square lg:aspect-[4/5]">
            <LandingImage
              src={landingHeroImage}
              alt={copy.imageAlt}
              fill
              priority
              sizes="(max-width: 767px) 320px, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function LandingMarquee({ items }: { items: LandingCopy["marquee"] }) {
  const loop = [...items, ...items];

  return (
    <div
      className="overflow-hidden border-y border-[var(--landing-border)] bg-[var(--landing-primary)] py-3.5"
      aria-hidden="true"
    >
      <div className="landing-marquee-track">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="landing-mono flex shrink-0 items-center gap-14 px-4 text-white"
          >
            {item}
            <span className="text-[var(--landing-gold)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function LandingCollections({
  locale,
  copy,
}: {
  locale: Locale;
  copy: LandingCopy["collections"];
}) {
  const [featured, ...rest] = landingCollections;

  return (
    <section className="landing-collections py-12 md:py-16 lg:py-28">
      <Container>
        <div className="landing-section-heading mb-6 flex items-end justify-between gap-4 lg:mb-12">
          <div>
            <span className="landing-mono landing-text-primary empty:hidden">{copy.eyebrow}</span>
            <h2 className="landing-display mt-2 text-[clamp(2rem,5vw,3.5rem)]">
              {copy.title}
            </h2>
          </div>
          <Link
            href={localePath(locale, "/collections")}
            className="landing-view-all landing-mono shrink-0 text-[var(--landing-muted)] transition-colors hover:text-[var(--landing-primary)]"
          >
            {copy.viewAll}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-rows-2 md:gap-5">
          <CollectionCard
            collection={featured}
            title={copy.titles[featured.titleKey]}
            subtitle={copy.subtitles[featured.subtitleKey]}
            locale={locale}
            className="col-span-2 md:col-span-1 md:row-span-2 md:min-h-[420px] lg:min-h-[520px]"
          />
          {rest.map((collection) => (
            <CollectionCard
              key={collection.slug}
              collection={collection}
              title={copy.titles[collection.titleKey]}
              subtitle={copy.subtitles[collection.subtitleKey]}
              locale={locale}
              className="md:min-h-[200px] lg:min-h-[250px]"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

function CollectionCard({
  collection,
  title,
  subtitle,
  locale,
  className,
}: {
  collection: (typeof landingCollections)[number];
  title: string;
  subtitle: string;
  locale: Locale;
  className?: string;
}) {
  return (
    <Link
      href={localePath(locale, collection.path)}
      className={cn(
        "collection-card landing-card group relative flex min-w-0 overflow-hidden",
        className,
      )}
      data-size={collection.size}
    >
      <LandingImage
        src={collection.imageUrl}
        alt={title}
        fill
        sizes={collection.size === "large" ? "(max-width: 767px) calc(100vw - 32px), 50vw" : "50vw"}
        className="object-cover transition-opacity duration-500 group-hover:opacity-90"
      />
      <div className="collection-overlay absolute inset-0 bg-gradient-to-t from-[var(--landing-ink)]/50 via-[var(--landing-ink)]/0 to-transparent" />
      <div
        className={cn(
          "flex flex-col gap-1 p-4 md:p-6 lg:p-8",
          collection.slug === "bee-de-chaumet"
            ? "relative mt-auto w-full md:absolute md:top-0 md:right-0 md:z-10 md:mt-0 md:w-fit md:max-w-[70%] md:text-right"
            : "relative mt-auto w-full",
        )}
      >
        <span className="landing-mono text-[var(--landing-gold)]">
          {subtitle}
        </span>
        <h3 className="landing-display text-xl text-white! md:text-3xl lg:text-4xl">
          {title}
        </h3>
      </div>
    </Link>
  );
}

function LandingNewArrivals({
  locale,
  copy,
}: {
  locale: Locale;
  copy: LandingCopy["arrivals"];
}) {
  return (
    <section className="landing-arrivals" aria-labelledby="arrivals-title">
      <Container>
        <div className="arrivals-heading">
          <h2 id="arrivals-title" className="landing-display">
            {copy.title}
          </h2>
          <Link
            href={localePath(locale, "/shop")}
            className="arrivals-view-all"
          >
            {copy.shopAll}
          </Link>
        </div>

        <div className="arrivals-grid">
          {landingProducts.map((product) => (
            <article key={product.path}>
              <Link
                href={localePath(locale, product.path)}
                className="arrival-card"
                data-product={product.titleKey}
              >
                <div className="arrival-media">
                  <div className="arrival-image">
                    <LandingImage
                      src={product.imageUrl}
                      alt={copy.products[product.titleKey]}
                      fill
                      sizes="(max-width: 639px) 46vw, (max-width: 1023px) 44vw, 23vw"
                      className={
                        product.titleKey === "silverTurquoiseRing"
                          ? "object-cover"
                          : "object-contain"
                      }
                    />
                  </div>
                  <span className="arrival-preview" aria-hidden="true">
                    {copy.viewPiece}
                  </span>
                </div>
                <div className="arrival-details">
                  <span
                    className="arrival-status"
                    data-status={product.availability}
                  >
                    {copy.availability[product.availability]}
                  </span>
                  <h3 className="arrival-title">
                    {copy.products[product.titleKey]}
                  </h3>
                  <span className="arrival-materials">
                    {copy.materials[product.titleKey]}
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function LandingEditorial({
  locale,
  copy,
}: {
  locale: Locale;
  copy: LandingCopy["editorial"];
}) {
  return (
    <section className="border-t border-[var(--landing-border)] bg-[var(--landing-surface)] pt-12 pb-14 md:pt-16 md:pb-20 lg:pt-28 lg:pb-36">
      <Container>
        <div className="grid items-center gap-7 md:grid-cols-2 md:gap-10 lg:gap-20">
          <div className="relative order-2 bg-[var(--landing-canvas)] p-3 shadow-[0_0_0_1px_var(--landing-primary)] md:order-1 md:p-4">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[7px] border border-[var(--landing-gold-deep)] md:inset-[9px]"
            />
            <div className="relative aspect-[8/5] overflow-hidden md:aspect-[5/4]">
              <LandingImage
                src={landingEditorialImage}
                alt={copy.imageAlt}
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="order-1 flex min-w-0 flex-col gap-5 md:order-2 lg:gap-6">
            <span className="landing-mono landing-text-gold">{copy.eyebrow}</span>
            <blockquote className="landing-quote text-[clamp(1.75rem,4vw,2.75rem)] leading-snug text-[var(--landing-ink)]">
              {copy.quote}
            </blockquote>
            <p className="max-w-md leading-relaxed text-[var(--landing-muted)]">
              {copy.body}
            </p>
            <Link href={localePath(locale, "/about/history")} className="landing-pill landing-pill-primary w-fit">
              {copy.cta}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function LandingJournal({
  locale,
  copy,
}: {
  locale: Locale;
  copy: LandingCopy["journal"];
}) {
  return (
    <section className="landing-journal border-t border-[var(--landing-border)] py-12 md:py-16 lg:py-28">
      <Container>
        <div className="mb-6 lg:mb-12">
          <span className="landing-mono landing-text-primary empty:hidden">{copy.eyebrow}</span>
          <h2 className="landing-display mt-2 text-[clamp(2rem,5vw,3rem)]">
            {copy.title}
          </h2>
        </div>

        <div className="landing-journal-grid grid gap-5 md:grid-cols-3 md:gap-6 lg:gap-8">
          {landingJournalPosts.map((post) => {
            const entry = copy.posts[post.postKey];
            const href = localePath(locale, post.path);
            return (
              <article key={post.path} className="journal-card group flex min-w-0 flex-col gap-4">
                <Link
                  href={href}
                  className="journal-card-media landing-card relative aspect-[4/3] overflow-hidden"
                >
                  <LandingImage
                    src={post.imageUrl}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 30vw, 33vw"
                    className={cn(
                      "object-cover transition-transform duration-500 group-hover:scale-105",
                      post.postKey === "atelierNotes" && "brightness-[1] contrast-[1.08]",
                    )}
                  />
                  {post.postKey === "atelierNotes" ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-black/5"
                    />
                  ) : null}
                </Link>
                <div className="journal-card-details">
                  {entry.date ? (
                    <span className="landing-mono text-[var(--landing-muted)]">
                      {entry.date}
                    </span>
                  ) : null}
                  <Link href={href} className="journal-card-heading">
                    <h3 className="journal-card-title">
                      {entry.title}
                    </h3>
                  </Link>
                  {entry.excerpt ? (
                    <p className="text-sm leading-relaxed text-[var(--landing-muted)]">
                      {entry.excerpt}
                    </p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
