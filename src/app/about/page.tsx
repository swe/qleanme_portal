import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import MeetTheTeam from '@/components/MeetTheTeam';
import { site } from '@/content/site';
import { areaPath, areas } from '@/content/areas';
import SectionTitle from '@/components/SectionTitle';
import Icon from '@/components/icons/Icon';

export const metadata: Metadata = pageMetadata('About us', 'Cleaningus is a home cleaning service in Metro Vancouver for people who\'ve got better things to do than scrub toilets. Here\'s why we exist and how we work.', '/about');

export default function AboutPage() {
    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title="About"
                    titleEnd="us"
                    intro={<p>A home cleaning service for people who&apos;ve got better things to do.</p>}
                />

                <section className="mil-p-0-15 mil-relative" id="scroll">
                    <div className="container">
                        <div className="row mil-jcb">
                            <div className="col-12 col-lg-8">
                                <article className="mil-publication mil-mb-15 q-prose">
                                    <h2>Why Cleaningus exists</h2>
                                    <p>We think weekends are too short to spend them scrubbing toilets.</p>
                                    <p>
                                        That&apos;s why we created Cleaningus: a home cleaning service for people who&apos;ve got
                                        better things to do.
                                    </p>
                                    <p>
                                        No complicated booking processes, unnecessary phone calls, or outdated ways of doing
                                        things. Just professional cleaning that fits around your life.
                                    </p>
                                    <blockquote>We&apos;re serious about cleaning. Everything else? Not so much.</blockquote>

                                    <h2>What a clean looks like</h2>
                                    <p>
                                        You pick the clean, the date and your address, and the calculator shows your price.
                                        Pay online, and that&apos;s the booking done.
                                    </p>
                                    <p>
                                        The day before, we check how to get in and anything we should know. On the day, we
                                        bring the supplies and text you when we&apos;re on the way. You don&apos;t need to be
                                        home.
                                    </p>
                                    <p>
                                        Afterwards, have a look around. If something&apos;s not right, tell us and we&apos;ll
                                        sort it out.
                                    </p>

                                    <h2>How we work</h2>
                                    <ul>
                                        <li>You see your price before you book. GST is included.</li>
                                        <li>
                                            Missed a spot? Tell us within {site.reCleanWindowHours} hours and we&apos;ll come back
                                            and redo it at no charge.
                                        </li>
                                        <li>
                                            Reviews on this site are real. Each one links to where the customer wrote it.
                                        </li>
                                    </ul>

                                    <h2>Where we are now</h2>
                                    <p>
                                        We&apos;re new, and based in {site.address.city}. That means fewer reviews than the big
                                        names. It also means we&apos;re a small local team. Call {site.phone.display} and
                                        you&apos;ll reach us.
                                    </p>
                                </article>
                            </div>
                            <div className="col-12 col-lg-4">
                                <div className="mil-sidebar mil-mb-f">
                                    <nav className="mil-sidebar-card mil-mb-15" aria-labelledby="about-nav">
                                        <h2 id="about-nav" className="mil-mb-40 mil-fs-24">
                                            Services
                                        </h2>
                                        <div className="mil-dots mil-mb-40" aria-hidden="true"></div>
                                        <ul className="mil-categories">
                                            <li><Link href="/regular">Regular cleaning</Link></li>
                                            <li><Link href="/deep">Deep cleaning</Link></li>
                                            <li><Link href="/moving">Move in/out cleaning</Link></li>
                                            <li><Link href="/subscription">Recurring plans</Link></li>
                                        </ul>
                                    </nav>
                                    <div className="mil-sidebar-card mil-mb-15 mil-bg-a-2">
                                        <h2 className="mil-fs-24 mil-m-4 mil-mb-30">Want to talk first?</h2>
                                        <Link href="/contact" className="mil-link mil-m-4">
                                            Get in touch <Icon name="arrow-right" className="mil-bg-a-1 mil-m-1" />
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
                            Where we clean.
                        </SectionTitle>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20 q-measure">
                            We&apos;re based in {site.address.city} and clean homes across Metro Vancouver. Pick your city
                            to see what&apos;s different about cleaning there.
                        </p>
                        <ul className="q-areas">
                            {areas.map((area) => (
                                <li key={area.slug} className="q-pill-light">
                                    <Link href={areaPath(area)}>{area.city}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <MeetTheTeam number="03" />
            </main>
            <Footer />
        </>
    );
}
