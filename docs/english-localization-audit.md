# English Localization Audit

Audited on December 16, 2026 against the latest `main`, `88e9b920e3a9c0383ca155fcf0e5578de5a6936b`. The initial working tree was clean. Separate responsive layout edits appeared during the audit and were preserved.

## Content synchronized

- Replaced outdated homepage campaign copy, jewelry display names, collection descriptions, and fictional journal dates with the current Persian content. Preserved all intentionally empty fields. Gemstone image alt text uses the same translated names as the visible labels.
- Translated the history page paragraph by paragraph, preserving seven chapters, paragraph counts, statements, quotes, and the linked founder and values phrases. Corrected eight-decade references, restored the full meaning of jewelry as an extension of a person, and retained Solar Hijri years 1392 and 1393 without invented Gregorian dates.
- Replaced both placeholder founder biographies with the supplied first-person accounts, preserving four and seven paragraphs and the existing bold markers.
- Synchronized the mission statement, all eleven values, religious references, closing statement, About Us introduction, and metadata.
- Corrected categories at their original array indices, synchronized all five services and four process steps, and removed unsupported sourcing and delivery claims.
- Standardized navigation, footer, and Distinguished Clients terminology. Synchronized five client records and their public caption copies, including the omitted Pakistan and China paragraphs, the English national-team reference in the Vladimir Koman caption, and England in place of the broader UK designation.
- Reviewed all 613 administrative entries. Corrected customer classifications, registration labels, sales notes, gemstone terminology, SMS campaign terminology, and inconsistent interface capitalization.
- Reused the synchronized English metadata in the root layout. Added minimum missing Persian accessibility labels without changing existing Persian editorial content.

## Translation entry count

Counts represent canonical source strings, including newly translated biography paragraphs. Reused navigation objects and mirrored public caption exports are counted once. Existing correct translations are excluded.

| Source | English entries changed |
| --- | ---: |
| `lib/i18n/store/messages/en.ts` | 61 |
| `lib/i18n/store/messages/history-en.ts` | 53 |
| `lib/i18n/store/messages/founders-en.ts` | 18 |
| `lib/i18n/store/messages/mission-en.ts` | 20 |
| `lib/i18n/store/messages/contact-en.ts` | 6 |
| `lib/i18n/admin/messages/en.ts` | 31 |
| `lib/showcase-pages.ts` | 63 |
| `lib/store-navigation.ts` | 3 |
| `public/rahil-top-clients/clients.json` | 12 |
| Inline header and footer copy | 8 |
| **Total** | **275** |

## Missing Persian translations

The only restored dictionary key is `about.pages.contact.form.success` in `contact-fa.ts`:

> پیام شما ارسال نشده است. لطفاً از طریق تلفن یا ایمیل با گالری تماس بگیرید.

Its English counterpart says: “Your message has not been sent. Please contact the gallery by phone or email.” The existing contact form continues to validate locally; no backend or delivery service was added.

Nine previously absent inline Persian accessibility labels were added: switching to English, closing the mobile menu, mobile navigation, opening the menu, primary navigation, search, account, cart, and the dynamic star rating. These are minimum functional UI translations. Every pre-existing Persian dictionary value, navigation label, client caption, and editorial string was preserved, including whitespace.

## Modified files

Localization changes were made in these twenty source/content files:

1. `lib/i18n/store/messages/en.ts`
2. `lib/i18n/store/messages/history-en.ts`
3. `lib/i18n/store/messages/founders-en.ts`
4. `lib/i18n/store/messages/mission-en.ts`
5. `lib/i18n/store/messages/contact-en.ts`
6. `lib/i18n/store/messages/contact-fa.ts`
7. `lib/i18n/admin/messages/en.ts`
8. `lib/showcase-pages.ts`
9. `lib/store-navigation.ts`
10. `app/[locale]/(store)/_components/store-layout.tsx` — localization changes share this file with separate responsive work.
11. `app/[locale]/(store)/_components/catalog.tsx` — localizes the rating accessibility label; functional inventory availability remains intact.
12. `app/layout.tsx`
13. `public/rahil-top-clients/clients.json`
14. `public/rahil-top-clients/captions-fa-en.md`
15. `public/rahil-top-clients/captions/01-delhi-mayor.txt`
16. `public/rahil-top-clients/captions/02-vladimir-koman.txt`
17. `public/rahil-top-clients/captions/04-uk.txt`
18. `public/rahil-top-clients/captions/10-pakistan.txt`
19. `public/rahil-top-clients/captions/11-china.txt`
20. `public/rahil-top-clients/index.html`

This report, `docs/english-localization-audit.md`, is an additional documentation file. The homepage, showcase, About Us components, locale helpers, admin screens, shared UI components, and other metadata generators were inspected; files already consuming correct localized data did not need changes.

Separate changes in `app/[locale]/(store)/_components/landing.tsx`, `app/globals.css`, `app/styles/landing.css`, `app/styles/footer.css`, `app/styles/themes/store.css`, and the responsive portions of `store-layout.tsx` belong to concurrent work. They were not authored or reverted as part of this audit.

## Verification

- Recursive comparison: **972 bilingual entries passed**, covering store, admin, showcase, and client data. Checked keys, defined values, shapes, array lengths, interpolation variables, intentional empties, bold markers, and Persian text in English data.
- Existing Persian values, navigation destinations, contact phone/email/social details, product keys, client identifiers, and image paths were compared with the baseline and preserved.
- `npx tsc --noEmit`: **passed**.
- `npm run lint`: **passed with 0 errors and 9 pre-existing unused-variable warnings** in unrelated admin/shared files.
- `npm run build`: **passed**, including compilation, TypeScript, page generation, and optimization. The initial sandboxed build stalled; the unrestricted rerun succeeded.
- Browser checks used an isolated production build containing only the localization changes and the original repository layouts, because concurrent rebuilds invalidated shared build chunks.
- Checked home, categories, services, history, founders, mission, clients, and contact in English and Persian at **320, 390, and 1440 pixels**: 48 route/viewport combinations. Verified locale direction, visible translated content, metadata, gemstone alt text, all founder paragraphs and bold formatting, history links, contact validation, accurate unsent status, reset behavior, and mobile navigation.
- The final isolated browser run reported **no localization assertion failures and no JavaScript exceptions**. Layout findings are recorded separately below.
- Two inherited visual limitations remain under the original styles: the English homepage footnote extends beyond the left edge, and the English header produces about 9 pixels of horizontal overflow at 320 pixels. Replacing the affected copy with the original English text reproduced the same bounds. These were left unchanged under the no-layout-change requirement; they are separate from the concurrent responsive work.
- The About Us navigation strip intentionally scrolls horizontally on mobile and was excluded from clipping findings.
- `git diff --check`: **passed**. Final scope review distinguished localization changes from the concurrent layout edits.

## Editorial confirmations

- The supplied client signatures consistently use **MOHAMMAD MAHDI FARAHNAKIAN**. The biographies therefore use **Mahdi Farahnakian** for the display name and **Mohammad Mahdi Farahnakian** in the autobiography, instead of the brief’s “Mehdi.” No other authoritative Latin spelling of Komeil’s name was found; the requested **Komeil Farahnakian (Taher)** was used.
- The Persian homepage hero alt text still describes a Joséphine Aigrette solitaire and references Chaumet, while the component displays the Rahil logo. Its faithful English equivalent was retained because correcting the Persian editorial source was outside the approved exceptions.
- Instagram and Telegram links remain generic platform URLs, as supplied in both locales. Official account URLs require a separate source update.
- Client identities and historical claims were translated from the Persian source; no new identities, credentials, dates, or commercial promises were introduced.

No localization change alters design styles, responsive behavior, animation, image assets, routes, API contracts, product identifiers, or business logic. No dependency, TypeScript suppression, backend, commit, push, or deployment was introduced.
