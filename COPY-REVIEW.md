# Cleaningus copy review

Things to confirm or decide before launch. None of these were "fixed" by inventing an answer. Where the old site said something unverifiable, the new copy either drops it or keeps it as-is and lists it here.

## Team feedback (December 16, 2026)

- **Founder bios removed.** The "Who's behind this" cards are gone from the home and About pages, along with the founder names, roles and bios in `site.ts`. In their place is a short "How this happened." story: friends who love parties started a cleaning service for the morning after, and a boring business doesn't have to be boring. It names nobody and claims no history. Please read it over.
- **"Dirty jokes. Serious standards."** New block on the home and About pages: background-checked cleaners, fully insured, secure access, satisfaction guaranteed (tied to the 24-hour re-clean window). `verifiedClaims.insured` and `backgroundChecked` are now `true`, which also adds "Are you insured?" (commercial liability insurance, certificate on request) and "Who will be in my home?" (criminal record check plus a trial clean) to the FAQ. **Confirm both are true and match how we actually screen cleaners.** Turning a flag off hides its card and FAQ answer. Terms §7 already mentions insurance, so item 8 below is resolved once this is confirmed.
- **After-party cleaning is its own service** at `/after-party`, priced exactly like a deep clean, with "What happens at your party stays at your party." It's the featured card on the home page and appears in the nav, footer, calculator, schema and every neighbourhood page. The old $49.45 "After-party cleanup" extra is gone. Its scope says we don't handle anything hazardous or biological beyond normal bathroom cleaning, and dishes stay an extra. Ops should confirm.
- **Post-Construction cleaning** belongs on the regular Qlean site, not here. It isn't built. The team says it's usually the most expensive clean; a starting point is about $75 an hour, to be confirmed.
- **Recurring plans paused.** `/subscription` redirects temporarily to `/regular`, and the nav, footer, About sidebar and sitemap no longer link to it. The home page teaser now says "Want it on repeat?": weekly or every two weeks at the regular price, no discount, set up by email or phone. The contact form topic is "Regular cleans on repeat". Revisit after the first month of bookings.
- **Mid-segment pricing.** Every clean is now estimated hours times an hourly rate: $50 regular, $58 deep, after-party and move in/out (`HOURLY_RATES` in `pricing.ts`). A regular one-bedroom is 2 hours ($100 + GST), plus 0.75 h per extra bedroom, 0.5 h per extra bathroom, 0.3 h per other room and 0.125 h per extra 50 sq ft. Deep and after-party are 1.6 times the regular hours ($185.60 for a one-bedroom), and move in/out adds an hour ($243.60). The team gave no move-out rate, so it uses the deep rate. Second cleaner +15% and the flat extras are unchanged. At $19 to $25 an hour cleaner pay, that leaves roughly half the price for everything else.
- **"No calls. No waiting. No guesswork. Get your price in seconds."** is under the hero buttons, and the marquee starts with it. The phone number is still in the header, footer and contact page (see item 7 below). This line is about getting a price and booking, not about whether we pick up.
- **No chatbot.** The Tawk live chat link stays as it was.

## 0. Downtown condo rebrand (December 2026)

The site now sells **condo cleaning in Downtown Vancouver only**, to 25 to 45 year olds, in an edgy, nightlife voice (innuendo, never explicit). Contact is **info@cleaningus.zone** on **cleaningus.zone**. Please check:

- **Service area.** "Downtown" means postal codes starting V6B, V6C, V6E, V6G and V6Z (`site.serviceArea`). The booking form and the checkout API both turn away addresses with any other postal code, or a suggestion in another city. Addresses typed without a postal code are let through. Parts of Gastown's east side, Chinatown and Strathcona are V6A and are **not** covered; the Gastown page says so. Widen the list if dispatch disagrees.
- **Office address removed.** No street address appears anywhere. The legal pages say "Vancouver, BC". PIPEDA and consumer-protection practice usually expect a mailing address for privacy requests; have the lawyer confirm whether email alone is enough.
- **Condos only.** The calculator has no home type any more; every quote is priced as a condo, and the unit number is always required. House and townhouse pricing is gone from `pricing.ts`.
- **Recurring plans** (paused since the team feedback above) are now derived from the calculator: a regular clean times the visits, 5% off every two weeks and 10% off weekly. That fixes the old plan/calculator mismatch (section 1, item 1), and plans now say 24 hours' notice to skip, matching the Terms (item 2). They're now before GST: $115.71, $219.24 and $438.48 a month.
- **Neighbourhood pages** (Yaletown, Coal Harbour, West End, Gastown, Crosstown, Downtown core) are written from general public knowledge, like the old city pages. They make no track-record claims. Old city URLs redirect: `/areas/vancouver` to `/areas/downtown-core`, the other five to the home page.
- **Voice.** Taglines and headings carry the innuendo ("Dirty condo✨inium? We don't judge.", "Pick your pleasure.", "Kiss and tell.", "We bring the toys"). Answers, prices, policies, legal pages and error messages stay plain. Run the ad copy past Meta and Google policy before spending money; "We bring the toys" is the riskiest line left on the site.
- **Phone** stays the toll-free 1 (877) 235-0829. "Talk to a human, small local team in Port Moody" is gone from Why Us.
- **Pricing (second pass, replaced by the mid-segment pricing above).** Prices are now **before GST**, with 5% GST added on top and shown as its own line in the summary and on the Stripe receipt. Rates end in odd cents: $31.45 a bedroom, $29.45 a bathroom, $15.45 an other room, $9.95 per extra 50 sq ft, $31.45 an hour for deep and move cleans. A one-bedroom regular clean is $60.90 + GST. Confirm these rates.
- **Cleaners.** Customers pick one or two cleaners. Two cleaners add **15% to the clean itself** (extras cost the same) and the summary says it takes about half as long. The 15% is a placeholder business decision; change `SECOND_CLEANER_MARKUP` in `pricing.ts`. The old "for bigger condos we send two people" line is gone.
- **Extras** now have flat prices and only show for the cleans they make sense for: Balcony $34.45, Inside the fridge $29.45, Inside the oven $39.45, Inside kitchen cabinets $34.45, Inside windows $39.45 (regular only, deep and move include them), Blinds $29.45, Wall scuffs $29.45, Odour reset $39.45, Bed changed $12.45, Laundry $24.45, Dishes $19.45, Pet hair $24.45. Ops should confirm the team can actually deliver **Odour reset** (what products, what result to promise) and **Laundry** (in-suite machines only, one load) before launch.
- **"Popular" tags** on Inside the oven and Fresh sheets on the bed are placeholders; we have no order data yet. Swap them for the real top sellers once there are bookings (`popular: true` in `ADDON_OPTIONS`). Extras no longer show prices or descriptions in the calculator or on the home page; the price shows up in the total when ticked.
- **Short-term rental switch removed** from the calculator, the pricing and the Downtown core page.
- **Removed filler lines:** the hero badge, "We just fix it.", "No phone calls. No awkward quotes. No questions asked.", "First time? We'll be gentle.", the service-card nicknames (The Quickie, Go Deep, Clean Break), the closing-section kicker, the footer blurb and the calculator intro.

## 1. Facts that disagree with each other

| # | Where | Problem | What the copy does for now |
|---|---|---|---|
| 1 | `plans.ts` vs `pricing.ts` | A recurring visit works out to about **$150** (every two weeks, studio/1-bed) or **$162** (weekly, 2-bed/2-bath). The calculator prices a regular clean of a 1-bed condo at **$60** and a 2-bed/2-bath at **$120**. A recurring clean costing more than double a one-off clean of the same place will look like a mistake. `plans.ts` itself says the plan prices are "set close to Metro Vancouver recurring rates", so they look like placeholders. | Plan numbers are untouched. The home page only links to the plans page and shows no plan prices. |
| 2 | Plans vs Terms | Plans say "skip a visit with **48 hours'** notice". Terms and FAQ say free changes need **more than 24 hours**. The plans FAQ also says "no contract and no cancellation fee", which the Terms don't mention (Terms §3 lets us keep up to 50% on late cancellations). | Wording kept as it was. Needs one rule, written into the Terms. |
| 3 | Plans | Checkout (`/api/checkout`) only takes one-time payments. Plans are "set up by phone or email". Nothing says how the monthly price is actually charged. | Copy says plans are set up by phone or email. It does not promise automatic billing. |
| 4 | First-clean 20% off | The popup emails a code, but checkout has no promo code field (`allow_promotion_codes` isn't set, no discount logic). The old copy said "use when you book". The Terms don't describe the offer either. | Removed "use when you book". Someone needs to decide how the code is redeemed and add the terms (expiry, one per household, which services). |
| 5 | Old hero card and FAQ | "Nothing added on the day" and "we don't add anything on the day" contradict Terms §1 (extra work agreed first) and §4 (paid parking added with your OK). | Replaced with wording that matches the Terms, and a note under the calculator. |
| 6 | "Metro Vancouver" | We serve six cities (Port Moody, Coquitlam, Burnaby, Vancouver, Richmond, Surrey). Not the North Shore, Langley, Delta, etc. The brief wants "Metro Vancouver" in headlines and SEO. | "Metro Vancouver" in headlines and metadata as briefed. The six cities are named in the FAQ, footer and area pages. Consider "Metro Vancouver" only once coverage grows, or say "Across Metro Vancouver, from Port Moody to Surrey". |
| 7 | Hero microcopy | Brief says "No phone calls." The site also shows the phone number everywhere, and plans can only be started by phone or email. | Used the brief's line for booking a one-off clean. The plans copy says clearly that plans start with a call or email. The hero "Call" button is gone; the number is still in the header, footer, contact page and FAQ. |
| 8 | Terms vs `verifiedClaims.insured = false` | Terms §7 refers to "the limit of our insurance", but the site makes no insurance claim anywhere because `insured` is false. | No insurance, WorkSafeBC or background-check copy appears. Terms untouched. |

## 2. Domain, email and legal

- **Domain and email: done.** `cleaningus.zone` and `info@cleaningus.zone` are in `site.ts`, `.env.example`, the README and the legal pages (through `{{domain}}` and `{{email}}`). Still to do outside the code: point the domain at Vercel, redirect `qlean.me`, move the Stripe webhook and update the Google Business Profile.
- **Legal docs:** only the brand name changed ("operating as Cleaningus"). Please confirm Cleaningus is registered as a trade name for Workbelt Automation Inc. before launch. "Last updated" dates were not changed, and the README already says to get the docs reviewed by a lawyer.
- **Logo, favicon and Open Graph image: done.** The C mark is redrawn as SVG. The site itself keeps the type-only `cleaningus.` wordmark; the mark appears in the share image, the favicons and search results. Favicons: `src/app/icon.svg` (turns white in dark mode), `icon.png` and `apple-icon.png`; `public/logo.png` is the 512px logo in the business schema. The dot uses the site pink (#FF2E88), a touch lighter than the PNG it was traced from.

## 3. Operational claims kept from the old site (need someone to confirm)

These were already on the site. They're plausible, but I can't verify them, so they're listed rather than removed.

- "We text you when we're on the way" and "we confirm access the day before" (services, how it works, small print).
- "For bigger homes we send two people" (deep clean).
- "Most places take half a day" (move-out).
- "Same cleaner when we can", "priority on weekend slots" (family plan), "inside fridge or oven once a month" (weekly plan).
- "The price is fixed, so if it takes us longer, that's on us" (booking summary).
- "Wall washing is available if you ask ahead" (move-out).
- Reply times: "within a few hours" (contact form, discount code) and "the same day, usually sooner" (email).
- Phone hours: Monday to Sunday, 8am to 8pm.
- Out-of-area bookings: "we'll confirm we can get there, or refund you".

## 4. Claims I removed because nothing backs them

- "Most people book this every week or two."
- "A good chance one of the founders picks up the phone."
- The About page origin story (the move-out quote, the deposit) and the "things we won't do" list (never promise a time we can't make, never overbook).
- "Small on purpose", "getting your deposit back" as an outcome, "it's the oven and cabinets that cost people deposits".
- "Most of what we clean here is condos / most Surrey homes we clean" (the business is new).

## 5. Brief items that don't have a place in the product

- **"Empty cart: Nothing dirty in here yet."** There's no cart. The booking summary only appears after the first step is filled in.
- **"Unavailable time slot: We're busy cleaning somewhere else. Try another time."** There's no availability check, so every slot is always selectable. Adding one would change booking logic. The copy is ready for when that exists.
- **Booking "Select property / service / extras / date".** The calculator is one screen, so the microcopy is spread across it: "What needs cleaning?", "When should we come over?", "Tell us about your place." (step heading), "Anything else?" (extras group), "Here's what we've got." (summary), "Let's make it official." (payment step). The visible field labels that tests and screen readers rely on stay literal ("Address", "Arrival time", "Your name").
- **Hero CTAs:** "Book a clean" and "Get a price" both jump to the calculator, since that's the only booking path.
- **Em dashes:** the About copy uses a colon where the brief had a dash.

## 6. Smaller changes worth knowing about

- The hero's rotating city name is gone (the headline changed). The six cities are listed in the footer and FAQ.
- The discount popup's "dismissed" key in local storage was renamed, so people who closed it before will see it once more.
- Nav and footer say "Recurring plans" (URL still `/subscription`). The plans page H1 is "Recurring home cleaning" for search.
- Added: "A little extra." (add-ons) under the service cards, "Getting clean is easy.", "Keep it clean." teaser and the closing "Your apartment is dirty. Your weekend shouldn't be." section on the home page.
- Section titles now wrap on phones, because some of the longer brand headlines pushed the page sideways.
- Validation and server error messages (`lib/order.ts`, API routes) are unchanged. They're already plain and the unit tests assert on them. Only the generic error page and checkout fallback got the brand voice, and payment errors keep "Nothing was charged."

## 7. Area pages (`/areas/[slug]`)

Each city page now has a longer intro, a one-line note per neighbourhood, three "Good to know" tips, city-specific service blurbs, a small city FAQ (with FAQ structured data) and the calculator. Please check:

- **Neighbourhood descriptions** ("towers around the Canada Line", "older character houses near Moody Centre", and so on) are general public knowledge, written from desk research, not from jobs we've done. Someone who knows the cities should skim them for anything wrong or dated.
- **No local track record is claimed** (no "we've cleaned X homes in Burnaby", no testimonials). The brief's rule on unverified claims still applies.
- **Operational statements** that match the Terms or the calculator: parking is only added with the customer's OK, basement-suite tenants need to agree, the short-term rental switch lowers the extra-bathroom charge on regular apartment and condo cleans, the earliest date is tomorrow, bookings run up to 90 days out. If any of these change, update `src/content/areas.ts`.
- **"Move-outs: elevator booking"** is advice for customers (strata rules), not a service we perform.
- **Port Moody FAQ** says the office is visit-by-appointment, as in `site.ts`.
- **Richmond intro** says it's "across the river" and Surrey "the farthest city we cover". Both are true from Port Moody, but confirm that matches how the team is actually dispatched.

## 8. New sections on service and About pages

- **Service pages** (`/regular`, `/deep`, `/moving`) now also have "Before we arrive" (prep list), "Not the clean you need?" (links to the other two cleans) and a four-question FAQ with structured data. All answers restate things already on the site or in the Terms. Two to confirm: the Move in/out FAQ says wall washing is "available if you ask ahead" (this was already in the page's "not included" note), and the Deep FAQ repeats "a few hours, two people for bigger homes".
- **About** gained "What a clean looks like" and a "Where we clean" section linking to the six area pages.
