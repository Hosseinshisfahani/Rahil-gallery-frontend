import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import type { getShowcaseCopy } from "@/lib/showcase-pages";
import { localePath } from "@/lib/store-navigation";
import type { Locale } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Container, SiteFooter } from "./store-layout";

type ShowcaseCopy = ReturnType<typeof getShowcaseCopy>;

function formatIndex(index: number, locale: Locale) {
  const value = String(index + 1);
  if (locale !== "fa") return value;
  return value.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
}

function EditorialHeading({
  label,
  title,
  light = false,
  className,
}: {
  label: string;
  title: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p
        className={cn(
          "showcase-label",
          light ? "text-[#d4c4a8]" : "text-accent",
        )}
      >
        {label}
      </p>
      <h2
        className={cn(
          "showcase-display mt-5 text-[clamp(2.35rem,6vw,5rem)]",
          light ? "showcase-on-dark" : "text-primary",
        )}
      >
        {title}
      </h2>
    </div>
  );
}

function PageHero({
  eyebrow,
  title,
  intro,
  indexLabel,
  images,
  reframeImages = false,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  indexLabel: string;
  images: readonly [string, string];
  reframeImages?: boolean;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-[#f4f1eb]">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 start-0 hidden w-[42%] bg-primary lg:block"
      />
      <Container className="showcase-hero-layout relative grid min-h-[calc(100svh-var(--header-height)-var(--header-nav-height))] items-center gap-12 py-14 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="showcase-hero-copy showcase-on-navy relative z-10 min-w-0 lg:pe-8 xl:pe-12">
          <p className="showcase-label text-accent lg:text-[#d4c4a8]">{eyebrow}</p>
          <h1 className="showcase-display showcase-hero-title mt-6 max-w-full text-[clamp(2.75rem,6vw,5.5rem)] text-primary">
            {title}
          </h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-ink-muted md:text-lg lg:text-white/75">
            {intro}
          </p>
          <a
            href="#overview"
            className="showcase-index mt-35 inline-flex items-center gap-3 text-primary lg:text-white"
          >
            {indexLabel}
            <ArrowDown aria-hidden="true" size={15} strokeWidth={1.5} />
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-3xl pb-12 ps-10 pt-2 md:ps-20 lg:pb-16">
          <div className="relative aspect-[4/5] overflow-hidden bg-white">
            <Image
              src={images[0]}
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 85vw, 45vw"
              className={cn(
                "object-cover",
                reframeImages && "origin-[90%_70%] scale-125 object-[50%_70%]",
              )}
            />
          </div>
          <div className="absolute bottom-0 start-0 aspect-[4/5] w-[42%] border-[10px] border-[#f4f1eb] bg-white md:border-[14px]">
            {reframeImages ? (
              <div className="absolute inset-0 overflow-hidden bg-[#eee5d5]" aria-hidden="true">
                <Image
                  src={images[1]}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 35vw, 18vw"
                  className="origin-top-left scale-[4] object-cover blur-2xl"
                />
              </div>
            ) : null}
            <Image
              src={images[1]}
              alt=""
              fill
              sizes="(max-width: 1024px) 35vw, 18vw"
              className={cn(
                "object-cover",
                reframeImages && "showcase-inset-zoom-out scale-80",
              )}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

function ContactPanel({
  locale,
  eyebrow,
  title,
  body,
  label,
  href = "/about/contact",
  className,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  body: string;
  label: string;
  href?: string;
  className?: string;
}) {
  const Arrow = locale === "fa" ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className={cn("bg-[#d4c4a8]", className)}>
      <Container className="grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-4xl">
          <p className="showcase-label text-primary">{eyebrow}</p>
          <h2 className="showcase-display mt-5 text-[clamp(2.4rem,5vw,4.5rem)] text-primary">
            {title}
          </h2>
          {body ? (
            <p className="mt-7 max-w-2xl text-base leading-8 text-primary/75 md:text-lg">
              {body}
            </p>
          ) : null}
        </div>
        <Link
          href={localePath(locale, href)}
          className="group inline-flex w-fit items-center gap-5 border-b border-primary pb-3 text-sm font-medium text-primary"
        >
          {label}
          <Arrow
            aria-hidden="true"
            size={18}
            strokeWidth={1.5}
            className="transition-transform group-hover:-translate-y-1"
          />
        </Link>
      </Container>
    </section>
  );
}

export function CategoriesPage({
  locale,
  copy,
}: {
  locale: Locale;
  copy: ShowcaseCopy["categories"];
}) {
  return (
    <div className="showcase-page categories-page">
      <main>
        <PageHero
          eyebrow={copy.eyebrow}
          title={copy.title}
          intro={copy.intro}
          indexLabel={copy.indexLabel}
          images={[
            "/landing/rahil-ring-hero.webp",
            "/landing/rahil-topaz-cream.webp",
          ]}
          reframeImages
        />

        <section id="overview" aria-labelledby="category-gallery-title" className="category-gallery scroll-mt-32">
          <Container>
            <header className="category-gallery-heading">
              <p className="showcase-label category-gallery-eyebrow">{copy.groupsLabel}</p>
              <h2 id="category-gallery-title" className="showcase-display category-gallery-title">
                {copy.groupsTitle}
              </h2>
              <p className="category-gallery-intro">{copy.groupsIntro}</p>
            </header>
            <div className="category-gallery-grid">
              {copy.groups.map((group) => (
                <article
                  key={group.title}
                  className="category-gallery-card"
                >
                  <div className="category-gallery-media">
                    {group.image ? (
                      <Image
                        src={group.image}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="category-gallery-image"
                      />
                    ) : null}
                  </div>
                  <div className="category-gallery-content">
                    <h3 className="showcase-display category-gallery-card-title">
                      {group.title}
                    </h3>
                    <p className="category-gallery-description">
                      {group.description}
                    </p>
                    {group.items?.length ? (
                      <ul className="category-gallery-details">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="category-gallery-detail"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <Link
                      href={localePath(locale, "/about/contact")}
                      className="category-gallery-link"
                      aria-label={`${copy.groupCta} — ${group.title}`}
                    >
                      <span>{copy.groupCta}</span>
                      {locale === "fa" ? (
                        <ArrowUpLeft aria-hidden="true" size={18} strokeWidth={1.4} />
                      ) : (
                        <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.4} />
                      )}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="category-jewelry" aria-labelledby="category-jewelry-title">
          <Container className="category-jewelry-layout">
            <header>
              <p className="showcase-label category-jewelry-label">{copy.jewelryLabel}</p>
              <h2 id="category-jewelry-title" className="showcase-display showcase-on-dark category-jewelry-title">
                {copy.jewelryTitle}
              </h2>
              <p className="category-jewelry-intro">
                {copy.jewelryIntro}
              </p>
            </header>
            <ol className="category-jewelry-list">
              {copy.jewelryTypes.map((type, index) => (
                <li key={type} className="category-jewelry-item">
                  <span className="showcase-num category-jewelry-number" aria-hidden="true">
                    {formatIndex(index, locale)}
                  </span>
                  <span>{type}</span>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <ContactPanel
          className="category-contact"
          locale={locale}
          href="/shop"
          eyebrow={copy.ctaEyebrow}
          title={copy.ctaTitle}
          body={copy.ctaBody}
          label={copy.ctaLabel}
        />
      </main>
      <SiteFooter
        locale={locale}
        hideIntro
        brandName={locale === "fa" ? "گالری راحیل" : "Rahil Gallery"}
        className="categories-footer"
        classNames={{ inner: "categories-footer-inner", brand: "categories-footer-brand" }}
      />
    </div>
  );
}

export function ServicesPage({
  locale,
  copy,
}: {
  locale: Locale;
  copy: ShowcaseCopy["services"];
}) {
  return (
    <div className="showcase-page">
      <main>
        <PageHero
          eyebrow={copy.eyebrow}
          title={copy.title}
          intro={copy.intro}
          indexLabel={copy.indexLabel}
          images={[
            "/landing/IMG_20220918_143321_562.jpg",
            "/landing/Gemini_Generated_Image_tkjtt2tkjtt2tkjt.jpeg",
          ]}
        />

        <section id="overview" className="scroll-mt-32 py-20 md:py-32">
          <Container>
            <EditorialHeading
              label={copy.servicesLabel}
              title={copy.servicesTitle}
              className="mx-auto text-center"
            />
            <div className="mt-16 border-t border-border">
              {copy.items.map((service, index) => (
                <article
                  key={service.title}
                  className="grid gap-8 border-b border-border py-10 md:grid-cols-[4rem_1fr_0.65fr] md:items-center md:gap-10 md:py-14"
                >
                  <span className="showcase-num text-4xl text-accent">
                    {formatIndex(index, locale)}
                  </span>
                  <div className="max-w-2xl">
                    <h3 className="showcase-display text-[clamp(1.55rem,2.4vw,2.15rem)] text-primary">
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-xl leading-7 text-ink-muted">
                      {service.description}
                    </p>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-elevated">
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-[#f4f1eb] py-20 md:py-28">
          <Container>
            <EditorialHeading
              label={copy.processLabel}
              title={copy.processTitle}
            />
            <ol className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
              {copy.process.map((step, index) => (
                <li key={step.title} className="bg-[#f4f1eb] p-8 md:p-10">
                  <span className="showcase-num text-5xl text-accent">
                    {formatIndex(index, locale)}
                  </span>
                  <h3 className="showcase-display mt-10 text-[1.65rem] text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-4 leading-7 text-ink-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <ContactPanel
          locale={locale}
          eyebrow={copy.ctaEyebrow}
          title={copy.ctaTitle}
          body={copy.ctaBody}
          label={copy.ctaLabel}
        />
      </main>
      <SiteFooter locale={locale} hideIntro />
    </div>
  );
}
