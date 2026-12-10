# QleanMe website

Marketing site and online booking for QleanMe, the home cleaning brand of Workbelt Automation Inc. Built with Next.js (App Router), React, Stripe Checkout and zod.

## Run it

```bash
pnpm install
cp .env.example .env.local   # fill in what you need, everything is optional locally
pnpm dev                     # http://localhost:3000
pnpm check                   # typecheck, lint, unit tests, build
```

## Where things live

- `src/content/site.ts`: every business fact (phone, address, hours, areas, founders, reviews). Change it here and it updates everywhere, including structured data.
- `src/content/services.ts`, `faq.ts`, `plans.ts`: page copy.
- `src/lib/pricing.ts`: the price formula, shared by the calculator and the checkout API. Prices include GST. The server recalculates every price, so the browser can't change what gets charged.
- `content/*.md`: privacy, terms and cookies drafts. Have a lawyer review them before launch.

## Services to configure

| What | Env vars | Without it |
| --- | --- | --- |
| Payments | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Checkout shows "call us" instead |
| Leads and paid orders to Telegram | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `TELEGRAM_TOPIC_ID` | Contact form shows the email address instead |
| SMS check before payment | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_VERIFY_SERVICE_SID`, `VERIFICATION_TOKEN_SECRET` | Step is skipped |
| Address suggestions | `GEOAPIFY_API_KEY` | Falls back to Nominatim, which matches whole words only |
| Live chat | `NEXT_PUBLIC_TAWK_CHAT_URL` | Uses the default Tawk link |

### Map and address search

The contact page shows an embedded OpenStreetMap map. It needs no key.

The booking form suggests addresses as you type, through `/api/address/suggest`, which runs on our server so the key never reaches the browser:

- **With `GEOAPIFY_API_KEY`:** uses [Geoapify](https://myprojects.geoapify.com)'s autocomplete (OpenStreetMap data), which matches half-typed words and adds the postal code. Only British Columbia addresses are shown, with Metro Vancouver first. The free plan covers 3,000 lookups a day and asks for the "Powered by Geoapify" credit shown under the suggestions.
- **No key, or Geoapify is down:** uses the public Nominatim server, limited to Metro Vancouver. Its rules allow one request a second, so the server queues and caches lookups. It only matches complete words.

Neither service knows apartment numbers, so the unit has its own field, shown for apartments and townhouses. It's required for an apartment or condo and optional for a townhouse. If a customer types the unit into the address anyway ("Apt 304, 1000 Beach Ave", "1000 Beach Ave #304", "304-1000 Beach"), `src/lib/address.ts` moves it into the Unit field and the building is looked up without it. Stripe, Telegram and the receipt get the full address as Canada Post writes it ("304-1000 Beach Avenue, Vancouver, BC V6E 4M2"), and Telegram also lists the unit on its own line.

## Before launch

- Founder names, photos and bios in `site.ts` (currently `[Founder 1 name]` and so on).
- Replace the placeholder reviews in `site.ts` with real ones, with the customer's permission. They are kept out of search-engine data.
- Turn on `verifiedClaims` (insurance, WorkSafeBC, background checks) only once you can show proof. The FAQ adds those answers automatically.
- Confirm weekly plan prices and rules in `plans.ts`.
- Legal review of `content/*.md`.
