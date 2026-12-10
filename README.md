<<<<<<< Updated upstream
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started
=======
# Cleaningus website

Marketing site and online booking for Cleaningus (formerly QleanMe), the home cleaning brand of Workbelt Automation Inc. Built with Next.js (App Router), React, Stripe Checkout and zod.
>>>>>>> Stashed changes

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

<<<<<<< Updated upstream
Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
=======
None of these services knows apartment numbers. As in the first version of the calculator, Unit # and Buzzer fields slide in next to the address once one is picked from the list (or typed and left). The unit is required for an apartment or condo and optional otherwise; the buzzer is always optional and goes to Stripe and Telegram on its own line. If a customer types the unit into the address anyway ("Apt 304, 1000 Beach Ave", "1000 Beach Ave #304", "304-1000 Beach"), `src/lib/address.ts` moves it into the Unit field and the building is looked up without it. Stripe, Telegram and the receipt get the full address as Canada Post writes it ("304-1000 Beach Avenue, Vancouver, BC V6E 4M2"), and Telegram also lists the unit on its own line.

## Before launch

- Founder photos (`photo` in `site.ts`; cards show initials until then) and Vlad's bio.
- Add real reviews to `reviews` in `site.ts`, each with the customer's permission and a link to where they posted it. Until then the home page says plainly that we're new.
- Turn on `verifiedClaims` (insurance, WorkSafeBC, background checks) only once you can show proof. The FAQ adds those answers automatically.
- Confirm recurring plan prices and rules in `plans.ts`.
- Work through `COPY-REVIEW.md`: facts in the new Cleaningus copy that need confirming, plus anything that disagrees with something else on the site.
- The domain (`qlean.me`) and support email are still the old ones. Swap them in `site.ts`, `.env.example` and the going-live steps below once the Cleaningus domain exists.
- Legal review of `content/*.md`.

## Going live

1. In Vercel, import the GitHub repo. Set every variable from `.env.example` for Production (live Stripe keys) and Preview (Stripe test keys). Keep `MAPBOX_ACCESS_TOKEN` and `GEOAPIFY_API_KEY` out of git; they only belong in Vercel and `.env.local`.
2. Add the `qlean.me` domain and set `NEXT_PUBLIC_SITE_URL=https://qlean.me`.
3. In Stripe (live mode), add a webhook to `https://qlean.me/api/stripe/webhook` for `checkout.session.completed` and copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
4. Smoke test on production: book the cheapest clean with a real card, check the Telegram message and the receipt, then refund it in Stripe.
5. In Google Search Console, verify the domain and submit `https://qlean.me/sitemap.xml`. Claim the Google Business Profile with exactly the name, address and phone in `site.ts`.
6. If something breaks, promote the previous deployment in Vercel (Deployments, then "Promote to Production"). Watch the Vercel logs and the Stripe dashboard for the first 48 hours.
>>>>>>> Stashed changes
