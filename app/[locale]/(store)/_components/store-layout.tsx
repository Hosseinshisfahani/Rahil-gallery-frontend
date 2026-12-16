"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, ChevronDown, Gem, MapPin, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  footerLinkGroups,
  getLocalizedLabel,
  localePath,
  primaryNavItems,
  switchLocalePath,
  type NavItem,
} from "@/lib/store-navigation";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { ClassNames, Locale } from "@/lib/types";
import { contactPageEn } from "@/lib/i18n/store/messages/contact-en";
import { contactPageFa } from "@/lib/i18n/store/messages/contact-fa";

// --- Container ---

export interface ContainerProps {
  className?: string;
  children: React.ReactNode;
  as?: "div" | "section" | "main" | "header" | "footer" | "article";
}

export function Container({
  className,
  children,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component className={cn("container-page", className)}>
      {children}
    </Component>
  );
}

// --- LocaleSwitcher ---

export interface LocaleSwitcherProps {
  locale?: Locale;
  className?: string;
  /** Override target path when switching (defaults to `/fa` or `/en`) */
  href?: string;
}

export function LocaleSwitcher({
  locale = "en",
  className,
  href,
}: LocaleSwitcherProps) {
  const targetLocale = locale === "fa" ? "en" : "fa";
  const label = targetLocale === "fa" ? "فا" : "EN";

  return (
    <Link
      href={href ?? localePath(targetLocale)}
      className={cn(
        "store-locale-switch text-xs font-medium uppercase tracking-widest text-ink-subtle transition-colors hover:text-ink",
        className,
      )}
      aria-label={locale === "fa" ? "تغییر به انگلیسی" : "Switch to Persian"}
    >
      {label}
    </Link>
  );
}

// --- MobileNavDrawer ---

export interface MobileNavDrawerProps {
  id?: string;
  locale?: Locale;
  open: boolean;
  onClose: () => void;
  navItems?: NavItem[];
  brandName?: string;
}

export function MobileNavDrawer({
  id,
  locale = "en",
  open,
  onClose,
  navItems = primaryNavItems,
  brandName = "Rahil Gallery",
}: MobileNavDrawerProps) {
  const side = locale === "fa" ? "left" : "right";
  const pathname = usePathname();

  return (
    <Sheet
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <SheetContent
        id={id}
        side={side}
        dir={locale === "fa" ? "rtl" : "ltr"}
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          if (!id) return;
          event.preventDefault();
          document.getElementById(`${id}-trigger`)?.focus();
        }}
        closeLabel={locale === "fa" ? "بستن" : "Close"}
        className="store-mobile-drawer gap-0 overflow-y-auto bg-surface p-0 text-ink lg:hidden"
      >
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="font-display text-base font-normal text-ink">
            {brandName}
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-1 flex-col px-6 py-4" aria-label={locale === "fa" ? "پیمایش موبایل" : "Mobile navigation"}>
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(locale, item.href)}
                  onClick={onClose}
                  aria-current={isNavActive(pathname, locale, item.href) ? "page" : undefined}
                  className="inline-flex min-h-11 items-center text-base font-medium text-ink aria-[current=page]:text-[var(--brand,var(--primary))]"
                >
                  {getLocalizedLabel(item, locale)}
                </Link>
                {item.children ? (
                  <ul className="mt-1 flex flex-col ps-4">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={localePath(locale, child.href)}
                          onClick={onClose}
                          aria-current={
                            isNavActive(pathname, locale, child.href) ? "page" : undefined
                          }
                          className="inline-flex min-h-11 items-center text-sm text-ink-muted aria-[current=page]:text-[var(--brand,var(--primary))]"
                        >
                          {getLocalizedLabel(child, locale)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border py-3">
            <Link
              href={localePath(locale, "/account")}
              onClick={onClose}
              className="inline-flex min-h-11 items-center text-sm text-ink"
            >
              {locale === "fa" ? "حساب کاربری" : "Account"}
            </Link>
            <LocaleSwitcher locale={locale} href={switchLocalePath(pathname, locale)} className="inline-flex min-h-11 items-center" />
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

function MenuIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function MobileMenuButton({
  onClick,
  label = "Open menu",
  expanded = false,
  controls,
  className,
}: {
  onClick: () => void;
  label?: string;
  expanded?: boolean;
  controls?: string;
  className?: string;
}) {
  return (
    <button
      id={controls ? `${controls}-trigger` : undefined}
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={expanded}
      aria-controls={controls}
      aria-haspopup="dialog"
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center p-0! text-ink lg:hidden",
        className,
      )}
    >
      <MenuIcon />
    </button>
  );
}

function isNavActive(pathname: string, locale: Locale, href: string) {
  const full = localePath(locale, href);
  return pathname === full || pathname.startsWith(`${full}/`);
}

function DesktopNavMenu({
  item,
  locale,
  pathname,
}: {
  item: NavItem;
  locale: Locale;
  pathname: string;
}) {
  const children = item.children ?? [];
  const active = isNavActive(pathname, locale, item.href);

  return (
    <div className="group relative">
      <Link
        href={localePath(locale, item.href)}
        aria-haspopup="true"
        aria-current={active ? "page" : undefined}
        className="ds-nav-link text-ink transition-colors hover:text-[var(--brand,var(--primary))] aria-[current=page]:text-[var(--brand,var(--primary))]"
      >
        {getLocalizedLabel(item, locale)}
      </Link>
      <div className="absolute top-full left-1/2 z-50 hidden -translate-x-1/2 pt-1 group-hover:block group-focus-within:block">
        <ul className="min-w-48 border border-border bg-surface py-2 shadow-[var(--shadow-md)]">
          {children.map((child) => (
            <li key={child.href}>
              <Link
                href={localePath(locale, child.href)}
                aria-current={isNavActive(pathname, locale, child.href) ? "page" : undefined}
                className="ds-nav-link block px-4 py-2.5 text-ink transition-colors hover:text-[var(--brand,var(--primary))] aria-[current=page]:text-[var(--brand,var(--primary))]"
              >
                {getLocalizedLabel(child, locale)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// --- SiteHeader ---

function IconLink({
  href,
  label,
  children,
  className,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center text-ink transition-colors hover:text-[var(--brand,var(--primary))] sm:size-10",
        className,
      )}
    >
      {children}
    </Link>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3-3" />
    </svg>
  );
}

function AboutIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6" />
      <circle cx="12" cy="7.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.5-7 8-7s8 3 8 7" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <path d="M6 7h12l-1 14H7L6 7z" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export interface SiteHeaderProps {
  locale?: Locale;
  className?: string;
  brandName?: string;
  brandHref?: string;
  navItems?: NavItem[];
  /** Absolute overlay on hero (landing) — no sticky, transparent gradient */
  overlay?: boolean;
  classNames?: ClassNames<"root" | "inner" | "nav" | "actions">;
}

export function SiteHeader({
  locale = "en",
  className,
  brandName = "Rahil Gallery",
  brandHref,
  navItems = primaryNavItems,
  overlay = false,
  classNames,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileNavId = useId();
  const pathname = usePathname();
  const home = brandHref ?? localePath(locale);

  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          overlay
            ? "landing-header-overlay absolute inset-x-0 top-0 z-40 border-b bg-transparent"
            : "store-header sticky top-0 z-40 border-b",
          className,
          classNames?.root,
        )}
      >
        <Container className={cn(classNames?.inner)}>
          <div className="store-header-inner grid h-[var(--header-height)] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-4">
            <div className="flex items-center gap-1">
              <MobileMenuButton
                onClick={() => setMobileOpen(true)}
                label={locale === "fa" ? "باز کردن منو" : "Open menu"}
                expanded={mobileOpen}
                controls={mobileNavId}
              />
              <LocaleSwitcher
                locale={locale}
                href={switchLocalePath(pathname, locale)}
                className="hidden sm:inline-flex"
              />
            </div>

            {overlay ? (
              <Link href={home} className="ds-wordmark font-display text-center">
                {brandName}
              </Link>
            ) : (
              <>
                <Link
                  href={home}
                  className="ds-wordmark font-display text-center lg:hidden"
                >
                  {brandName}
                </Link>
                <nav
                  className={cn(
                    "landing-header-nav store-header-nav hidden items-center justify-center gap-6 lg:flex xl:gap-8",
                    classNames?.nav,
                  )}
                  aria-label={locale === "fa" ? "پیمایش اصلی" : "Primary"}
                >
                  {navItems.map((item) =>
                    item.children?.length ? (
                      <DesktopNavMenu
                        key={item.href}
                        item={item}
                        locale={locale}
                        pathname={pathname}
                      />
                    ) : (
                      <Link
                        key={item.href}
                        href={localePath(locale, item.href)}
                        aria-current={
                          isNavActive(pathname, locale, item.href)
                            ? "page"
                            : undefined
                        }
                        className="ds-nav-link text-ink transition-colors hover:text-[var(--brand,var(--primary))] aria-[current=page]:text-[var(--brand,var(--primary))]"
                      >
                        {getLocalizedLabel(item, locale)}
                      </Link>
                    ),
                  )}
                </nav>
              </>
            )}

            <div
              className={cn(
                "flex items-center justify-end gap-0",
                classNames?.actions,
              )}
            >
              <IconLink href={localePath(locale, "/search")} label={locale === "fa" ? "جستجو" : "Search"}>
                <SearchIcon />
              </IconLink>
              <IconLink
                href={localePath(locale, "/about")}
                label={locale === "fa" ? "درباره ما" : "About Us"}
                className="hidden sm:inline-flex"
              >
                <AboutIcon />
              </IconLink>
              <IconLink href={localePath(locale, "/account")} label={locale === "fa" ? "حساب کاربری" : "Account"} className="hidden sm:inline-flex">
                <UserIcon />
              </IconLink>
              <IconLink href={localePath(locale, "/cart")} label={locale === "fa" ? "سبد خرید" : "Cart"}>
                <BagIcon />
              </IconLink>
            </div>
          </div>
        </Container>
      </header>
      <MobileNavDrawer
        id={mobileNavId}
        locale={locale}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={navItems}
        brandName={brandName}
      />
    </>
  );
}

// --- SiteFooter ---

export interface SiteFooterProps {
  locale?: Locale;
  hideIntro?: boolean;
  className?: string;
  brandName?: string;
  tagline?: string;
  classNames?: ClassNames<"root" | "inner" | "brand">;
}

function FooterColumn({
  title,
  links,
  locale,
}: {
  title: string;
  links: readonly { href: string; labelEn: string; labelFa: string }[];
  locale: Locale;
}) {
  const [expanded, setExpanded] = useState(false);
  const linksId = useId();

  return (
    <nav className="footer-column" aria-label={title}>
      <h3 className="footer-heading">
        <span className="footer-desktop-heading">{title}</span>
        <button
          type="button"
          className="footer-toggle"
          aria-expanded={expanded}
          aria-controls={linksId}
          onClick={() => setExpanded(!expanded)}
        >
          {title}
          <ChevronDown aria-hidden="true" />
        </button>
      </h3>
      <ul id={linksId} className="footer-links" data-expanded={expanded}>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={localePath(locale, link.href)}
              className="footer-link"
            >
              {getLocalizedLabel(link, locale)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const defaultTaglines: Record<Locale, string> = {
  en: "Fine jewelry and enduring art, from our workshop to you.",
  fa: "جواهرات ظریف و هنر ماندگار، از کارگاه ما تا شما.",
};

const columnTitles: Record<Locale, { shop: string; brand: string; help: string }> = {
  en: { shop: "The Rahil Treasury", brand: "The World of Rahil", help: "Client Guide" },
  fa: { shop: "گنجینه راحیل", brand: "دنیای راحیل", help: "راهنمای همراهی" },
};

export function SiteFooter({
  locale = "en",
  hideIntro = false,
  className,
  brandName,
  tagline,
  classNames,
}: SiteFooterProps) {
  const isFa = locale === "fa";
  const columns = columnTitles[locale];
  const displayBrandName = brandName ?? (isFa ? "گالری راحیل" : "Rahil Gallery");
  const contact = isFa ? contactPageFa : contactPageEn;

  return (
    <footer
      className={cn(
        "site-footer",
        className,
        classNames?.root,
      )}
    >
      <Container className={cn("footer-inner", classNames?.inner)}>
        {!hideIntro ? (
          <div className="footer-intro">
            <div>
              <span className="footer-eyebrow">
                {isFa ? "میراث اصیل، هنر ماندگار" : "Authentic Heritage, Enduring Art"}
              </span>
              <h2 className="footer-statement">
                {isFa ? "هر انسان، یک گوهر" : "Every Person, a Gem"}
              </h2>
            </div>
            <Link href={localePath(locale, "/about/contact")} className="footer-contact-cta">
              {isFa ? "گفت‌وگو با گالری" : "Talk to the Gallery"}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        ) : null}
        <div className="footer-grid">
          <div className={cn("footer-brand", classNames?.brand)}>
            <Link
              href={localePath(locale)}
              className="footer-wordmark"
            >
              <Gem aria-hidden="true" />
              {displayBrandName}
            </Link>
            <p className="footer-tagline">
              {tagline ?? defaultTaglines[locale]}
            </p>
            <address className="footer-address">
              <Link href={localePath(locale, "/about/contact")} className="footer-contact-link">
                <MapPin aria-hidden="true" />
                <span>{contact.address}</span>
              </Link>
              <a href={contact.phoneHref} className="footer-contact-link">
                <Phone aria-hidden="true" />
                <bdi dir="ltr">{contact.phone}</bdi>
              </a>
            </address>
          </div>
          <FooterColumn
            title={columns.shop}
            links={footerLinkGroups.shop}
            locale={locale}
          />
          <FooterColumn
            title={columns.brand}
            links={footerLinkGroups.brand}
            locale={locale}
          />
          <FooterColumn
            title={columns.help}
            links={footerLinkGroups.help}
            locale={locale}
          />
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} {displayBrandName}.{" "}
            {isFa ? "تمامی حقوق محفوظ است." : "All rights reserved."}
          </p>
          <div className="footer-utilities">
            <Link href={localePath(locale, "/terms")} className="footer-legal-link">
              {isFa ? "شرایط استفاده" : "Terms of use"}
            </Link>
            <button
              type="button"
              className="footer-back-top"
              onClick={() => window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
              })}
            >
              {isFa ? "بازگشت به بالا" : "Back to top"}
              <ArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}

// --- StoreChrome ---

/**
 * Store chrome: header on all store routes; landing keeps overlay header + footer
 * inside `.landing` so landing.css selectors continue to apply.
 */
export function StoreChrome({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const home = localePath(locale);
  const isLanding = pathname === home;

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
  }, [locale]);

  if (isLanding) {
    return (
      <div className="landing flex min-h-full flex-1 flex-col">
        <SiteHeader locale={locale} brandHref={home} overlay />
        {children}
        <SiteFooter locale={locale} />
      </div>
    );
  }

  return (
    <>
      <SiteHeader locale={locale} brandHref={home} />
      {children}
    </>
  );
}
