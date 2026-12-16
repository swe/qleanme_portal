import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import OurStory from '@/components/OurStory';
import Standards from '@/components/Standards';
import { site } from '@/content/site';
import { areaPath, areas } from '@/content/areas';
import SectionTitle from '@/components/SectionTitle';
import Icon from '@/components/icons/Icon';
import { withDot } from '@/components/HeadingDot';

export const metadata: Metadata = pageMetadata('About us', 'Cleaningus cleans condos in Downtown Vancouver. Only condos, only downtown. Here\'s why we do it this way.', '/about');

export default function AboutPage() {
    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title="About"
                    titleEnd="us"
                    intro={<p>Condos only. Downtown only. That&apos;s the whole pitch.</p>}
                    aside={
                        <dl className="q-numbers">
                            <div>
                                <dt>1</dt>
                                <dd>kind of home</dd>
                            </div>
                            <div>
                                <dt>{site.neighbourhoods.length}</dt>
                                <dd>neighbourhoods</dd>
                            </div>
                            <div>
                                <dt>0</dt>
                                <dd>bridges to cross</dd>
                            </div>
                        </dl>
                    }
                />

                <section className="mil-p-0-15 mil-relative" id="scroll">
                    <div className="container">
                        <div className="row mil-jcb">
                            <div className="col-12 col-lg-8">
                                <article className="mil-publication mil-mb-15 q-prose">
                                    <h2>{withDot('Why Cleaningus exists')}</h2>
                                    <p>Downtown is for living. Rooftop drinks, late dinners, the seawall at sunset, sleeping in on Sunday.</p>
                                    <p>
                                        Scrubbing a shower isn&apos;t on that list. So we built a cleaning service for one kind of
                                        home, in one part of the city, for people with better plans.
                                    </p>
                                    <blockquote>We&apos;re serious about cleaning. Everything else? Not so much.</blockquote>

                                    <h2>{withDot('Why only condos')}</h2>
                                    <p>
                                        Because we&apos;d rather be very good at one thing. Concierge desks, fobs, buzzers, elevator
                                        bookings, compact kitchens, glass everywhere: condo life has its own rules, and we know them.
                                    </p>

                                    <h2>{withDot('Why only downtown')}</h2>
                                    <p>
                                        Short trips between buildings mean we spend our time cleaning, not stuck on a bridge.
                                        {' '}{site.neighbourhoods.slice(0, -1).join(', ')} and {site.neighbourhoods.at(-1)}. That&apos;s our
                                        turf, and we&apos;re staying in it.
                                    </p>

                                    <h2>{withDot('How it goes down')}</h2>
                                    <ul>
                                        <li>You pick the clean, the date and your address. The price shows up straight away, with GST on top.</li>
                                        <li>The day before, we check how to get in. You don&apos;t need to be home.</li>
                                        <li>
                                            Missed a spot? Tell us within {site.reCleanWindowHours} hours and we&apos;ll come back
                                            and redo it at no charge.
                                        </li>
                                        <li>Reviews on this site are real. Each one links to where the customer wrote it.</li>
                                    </ul>

                                    <h2>{withDot('Where we are now')}</h2>
                                    <p>
                                        We&apos;re new. That means fewer reviews than the big names, and a team that actually picks up.
                                        Email <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone.display}.
                                    </p>
                                </article>
                            </div>
                            <div className="col-12 col-lg-4">
                                <div className="mil-sidebar mil-mb-f">
                                    <nav className="mil-sidebar-card mil-mb-15" aria-labelledby="about-nav">
                                        <h2 id="about-nav" className="mil-mb-40 mil-fs-24">
                                            {withDot('Services')}
                                        </h2>
                                        <div className="mil-dots mil-mb-40" aria-hidden="true"></div>
                                        <ul className="mil-categories">
                                            <li><Link href="/regular">Regular cleaning</Link></li>
                                            <li><Link href="/deep">Deep cleaning</Link></li>
                                            <li><Link href="/after-party">After-party cleaning</Link></li>
                                            <li><Link href="/moving">Move in/out cleaning</Link></li>
                                        </ul>
                                    </nav>
                                    <div className="mil-sidebar-card mil-mb-15 mil-bg-a-2">
                                        <h2 className="mil-fs-24 mil-m-4 mil-mb-30">{withDot('Want to talk first?')}</h2>
                                        <Link href="/contact" className="mil-link mil-m-4">
                                            Slide into our inbox <Icon name="arrow-right" className="mil-bg-a-1 mil-m-1" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mil-p-0-15" aria-labelledby="about-areas">
                    <div className="container">
                        <SectionTitle id="about-areas" number="02">
                            Our turf.
                        </SectionTitle>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20 q-measure">
                            We clean condos in {site.serviceArea.name} and nowhere else. Pick your neighbourhood to see what we
                            know about it.
                        </p>
                        <ul className="q-areas">
                            {areas.map((area) => (
                                <li key={area.slug} className="q-pill-light">
                                    <Link href={areaPath(area)}>{area.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <OurStory number="03" />
                <Standards number="04" />
            </main>
            <Footer />
        </>
    );
}
