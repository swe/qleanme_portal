# Cleaningus website

Marketing site and online booking for Cleaningus (formerly QleanMe), the condo cleaning brand of Workbelt Automation Inc. Built with Next.js (App Router), React, Stripe Checkout and zod.

Cleaningus cleans **condos only, in Downtown Vancouver only** (postal codes V6B, V6C, V6E, V6G, V6Z), for people aged roughly 25 to 45. Contact: info@cleaningus.zone.

## Brand voice

Edgy and nightlife-toned: cheeky innuendo and attitude, never explicit, no nudity. The look is near-black, hot pink `#FF2E88`, acid lime `#C6FF3D` and violet `#6D28D9` on warm off-white, with Bricolage Grotesque for headings. Pink and lime only go on dark backgrounds or behind black text; violet is the text and link colour on light backgrounds (see the note at the top of `src/styles/site.css`).

The jokes stop where facts start. Prices, policies, the legal pages and validation messages stay plain. Never claim anything we can't show: insurance, WorkSafeBC, background checks and eco products only appear while `verifiedClaims` in `site.ts` says they're true (insurance and background checks are on; the "Dirty jokes. Serious standards." block and the FAQ read these flags), and reviews must be real and linked.

## Run it

```bash
pnpm install
cp .env.example .env.local   # fill in what you need, everything is optional locally
pnpm dev                     # http://localhost:3000
pnpm check                   # typecheck, lint, unit tests, build
pnpm test:e2e                # build, then Playwright on iPhone, Pixel and desktop, with an axe WCAG 2.2 AA scan
```

The end-to-end tests mock Stripe, Telegram, SMS and address lookups, so they never touch a real service. First run: `pnpm exec playwright install chromium webkit`.

## Where things live

- `src/content/site.ts`: every business fact (phone, email, hours, service area and postal prefixes, neighbourhoods, reviews, re-clean and cancellation windows). Change it here and it updates everywhere, including the legal pages (`{{address}}`, `{{domain}}`, `{{email}}`, `{{cancelHours}}` and `{{reCleanHours}}` in `content/*.md`) and structured data. There is no street address on purpose.
- `src/content/services.ts`, `faq.ts`, `plans.ts` (paused), `areas.ts`: page copy. Each entry in `services.ts` is a service page (regular, deep, after-party, move in/out). Each entry in `areas.ts` is a downtown neighbourhood and becomes a page at `/areas/<slug>` and a footer link. The old city pages redirect (see `next.config.ts`).
- `src/components/icons/`: the inline SVG icons. To add one, copy its path from `node_modules/@fortawesome/fontawesome-free/svgs` into `paths.ts`.
- `src/lib/pricing.ts`: the price formula, shared by the calculator, the recurring plans and the checkout API. Condos only, so there is no property type. Every clean is estimated hours of work times an hourly rate aimed at the middle of the Vancouver market (`HOURLY_RATES`: $50 regular, $58 deep, after-party and move in/out). A regular one-bedroom is two hours; deep and after-party take 1.6 times the regular hours, and move in/out adds another hour. Prices are before GST; 5% GST is added on top and charged as its own line in Stripe. Extras have flat prices and a list of the cleans they apply to; a second cleaner adds 15% to the clean itself. The server recalculates every price, so the browser can't change what gets charged.
- `src/lib/address.ts` and `src/lib/order.ts`: the downtown check. An address whose postal code isn't on the list (or a suggestion in another city) is turned away in the form and again on the server.
- `content/*.md`: privacy, terms and cookies drafts. Have a lawyer review them before launch.

## Services to configure

| What | Env vars | Without it |
| --- | --- | --- |
| Payments | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Checkout shows "call us" instead |
| Leads and paid orders to Telegram | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `TELEGRAM_TOPIC_ID` | Contact form shows the email address instead |
| SMS check before payment | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_VERIFY_SERVICE_SID`, `VERIFICATION_TOKEN_SECRET` | Step is skipped |
| Address suggestions | `MAPBOX_ACCESS_TOKEN`, optional backup `GEOAPIFY_API_KEY` | Falls back to Nominatim, which matches whole words only |
| Live chat | `NEXT_PUBLIC_TAWK_CHAT_URL` | Uses the default Tawk link |

### Address search

The booking form suggests addresses as you type, through `/api/address/suggest`, which runs on our server so the key never reaches the browser:

- **With `MAPBOX_ACCESS_TOKEN`:** uses the [Mapbox Geocoding API](https://docs.mapbox.com/api/search/geocode/) (v6), which matches half-typed words and adds the postal code. It only searches the downtown peninsula, shows up to five matches and includes streets as well as exact addresses. Picking a street without a number puts the cursor at the start and asks for the house number. Mapbox requires the "© Mapbox" credit shown under the suggestions.
- **With `GEOAPIFY_API_KEY`:** used if Mapbox isn't set up, fails or finds nothing. [Geoapify](https://myprojects.geoapify.com)'s autocomplete works the same way. The free plan covers 3,000 lookups a day and asks for the "Powered by Geoapify" credit.
- **No key, or both are down:** uses the public Nominatim server, limited to downtown. Its rules allow one request a second, so the server queues and caches lookups. It only matches complete words.

None of these services knows apartment numbers. As in the first version of the calculator, Unit # and Buzzer fields slide in next to the address once one is picked from the list (or typed and left). The unit is always required (every condo has one); the buzzer is always optional and goes to Stripe and Telegram on its own line. If a customer types the unit into the address anyway ("Apt 304, 1000 Beach Ave", "1000 Beach Ave #304", "304-1000 Beach"), `src/lib/address.ts` moves it into the Unit field and the building is looked up without it. Stripe, Telegram and the receipt get the full address as Canada Post writes it ("304-1000 Beach Avenue, Vancouver, BC V6E 4M2"), and Telegram also lists the unit on its own line.

## Before launch

- Add real reviews to `reviews` in `site.ts`, each with the customer's permission and a link to where they posted it. Until then the home page says plainly that we're new.
- `verifiedClaims.insured` and `backgroundChecked` are on. Keep the insurance certificate and the background-check process on file, and switch a flag off if either lapses. WorkSafeBC stays off until it's in place.
- Recurring plans are paused: `/subscription` temporarily redirects to `/regular` (`next.config.ts`) and nothing links to it. `plans.ts`, `Subscription.tsx` and the page are kept for when the unit economics are clear; remove the redirect and restore the nav, footer and sitemap links to bring them back.
- Work through `COPY-REVIEW.md`: facts in the new Cleaningus copy that need confirming, plus anything that disagrees with something else on the site.
- Real photography for the hero and footer (night-time downtown, condo interiors). The hero currently darkens the old photo and adds neon glows in CSS.
- Legal review of `content/*.md`.

## Going live

1. In Vercel, import the GitHub repo. Set every variable from `.env.example` for Production (live Stripe keys) and Preview (Stripe test keys). Keep `MAPBOX_ACCESS_TOKEN` and `GEOAPIFY_API_KEY` out of git; they only belong in Vercel and `.env.local`.
2. Add the `cleaningus.zone` domain and set `NEXT_PUBLIC_SITE_URL=https://cleaningus.zone`. Redirect `qlean.me` to it.
3. In Stripe (live mode), add a webhook to `https://cleaningus.zone/api/stripe/webhook` for `checkout.session.completed` and copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
4. Smoke test on production: book the cheapest clean with a real card, check the Telegram message and the receipt, then refund it in Stripe.
5. In Google Search Console, verify the domain and submit `https://cleaningus.zone/sitemap.xml`. Claim the Google Business Profile as a service-area business (Downtown Vancouver, address hidden) with the name, email and phone in `site.ts`.
6. If something breaks, promote the previous deployment in Vercel (Deployments, then "Promote to Production"). Watch the Vercel logs and the Stripe dashboard for the first 48 hours.
