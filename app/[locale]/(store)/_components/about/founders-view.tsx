import Image from "next/image";
import { aboutPath, nextAboutSlug } from "@/lib/about/pages";
import type { StoreMessages } from "@/lib/i18n/store";
import { localePath } from "@/lib/store-navigation";
import type { Locale } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AboutNextLink } from "./about-blocks";
import { Container } from "../store-layout";

/** Portraits in the same order as the people copy. Circle hides the formal portrait’s white corners. */
const portraits = [
  { src: "/about/IMG_20250828_125056_806.jpg", shape: "circle" },
  { src: "/about/founder-bazaar.jpg", shape: "portrait" },
] as const;

function renderParagraph(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index} className="font-semibold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );
}

export function FoundersView({
  locale,
  about,
}: {
  locale: Locale;
  about: StoreMessages["about"];
}) {
  const founders = about.pages.founders;
  const next = nextAboutSlug("founders");
  const profiles = founders.people
    .map((person, index) => ({
      person,
      portrait: portraits[index],
      flip: index % 2 === 1,
    }))
    .reverse();

  return (
    <>
      <Container className="pt-14 md:pt-20">
        <h1 className="about-kicker">{founders.title}</h1>
      </Container>

      <Container className="py-16 md:py-24">
        <ol className="flex flex-col gap-20 md:gap-28">
          {profiles.map(({ person, portrait, flip }) => {
            return (
              <li
                key={person.name}
                className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
              >
                <figure
                  className={cn(
                    "relative mx-auto w-full max-w-[26rem] bg-surface-elevated",
                    portrait?.shape === "circle"
                      ? "aspect-square overflow-hidden rounded-full"
                      : "aspect-[2/3]",
                    flip && "md:order-2",
                  )}
                >
                  {portrait ? (
                    <Image
                      src={portrait.src}
                      alt={person.imageAlt}
                      fill
                      sizes="(min-width: 48rem) 26rem, 100vw"
                      className={
                        portrait.shape === "circle"
                          ? "scale-[1.04] object-cover"
                          : "object-cover"
                      }
                    />
                  ) : null}
                </figure>
                <div className={cn(flip && "md:order-1")}>
                  <p className="about-kicker">{person.role}</p>
                  <h2 className="about-display mt-3 text-[clamp(2rem,4vw,3rem)]">
                    {person.name}
                  </h2>
                  <div className="mt-6 space-y-6">
                    {person.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-base leading-relaxed text-ink-muted md:text-lg"
                      >
                        {renderParagraph(paragraph)}
                      </p>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>

      <Container className="pb-20 md:pb-28">
        <AboutNextLink
          href={localePath(locale, aboutPath(next))}
          kicker={about.continueLabel}
          title={about.pages[next].title}
        />
      </Container>
    </>
  );
}
