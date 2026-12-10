import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import MeetTheTeam from '@/components/MeetTheTeam';
import { founders, foundersReady, site } from '@/content/site';
import Icon from '@/components/icons/Icon';

export const metadata: Metadata = pageMetadata('About us', 'QleanMe is a small Port Moody home cleaning company run by three founders. Here is why we started it and how we work.', '/about');

const [visionary, technologist, investor] = founders.map((founder, i) =>
    foundersReady ? founder.name : ['One of us', 'Another', 'The third'][i]
);

export default function AboutPage() {
    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title="About"
                    titleEnd="us"
                    intro={<p>Three people, one small cleaning company, and a few things we refuse to do.</p>}
                />

                <section className="mil-p-0-15 mil-relative" id="scroll">
                    <div className="container">
                        <div className="row mil-jcb">
                            <div className="col-12 col-lg-8">
                                <article className="mil-publication mil-mb-15 q-prose">
                                    <h2>Why we started</h2>
                                    <p>
                                        It started with a move-out clean. The quote on the phone was one number, the
                                        bill at the door was another, and the landlord still kept part of the deposit
                                        because of the oven. Most people we know in Vancouver have a story like that.
                                    </p>
                                    <p>
                                        None of it is hard to fix. Tell people the price before they book. Clean the
                                        oven. Answer the phone when something goes wrong. We started QleanMe to do those
                                        things every time, not just when it&apos;s convenient.
                                    </p>

                                    <h2>Who does what</h2>
                                    <p>
                                        <strong>{visionary}</strong> decides what &quot;clean&quot; means here. That
                                        sounds vague until you see the checklist, which is long, and specific about
                                        things like the top of the fridge.
                                    </p>
                                    <p>
                                        <strong>{technologist}</strong> built the booking system and the price
                                        calculator, so you can see what it costs without calling anyone. If something on
                                        the site doesn&apos;t work, it goes straight to them.
                                    </p>
                                    <p>
                                        <strong>{investor}</strong> has spent years backing service businesses and
                                        watching which ones last. The answer is usually boring: fair prices, cleaners who
                                        are paid properly, and not growing faster than the team can handle. That&apos;s
                                        the plan here too.
                                    </p>

                                    <blockquote>
                                        We&apos;d rather do fewer cleans properly than a lot of them badly.
                                    </blockquote>

                                    <h2>Things we won&apos;t do</h2>
                                    <ul>
                                        <li>Change the price on the day. What you book is what you pay, tax included.</li>
                                        <li>
                                            Post reviews we didn&apos;t earn. When we show one, it links to where the
                                            customer wrote it.
                                        </li>
                                        <li>Promise a time we can&apos;t make.</li>
                                        <li>Take more bookings than our team can do well.</li>
                                    </ul>

                                    <h2>Where we are now</h2>
                                    <p>
                                        We&apos;re new, and based in Port Moody. That means fewer reviews than the big
                                        names. It also means that if you call {site.phone.display}, there&apos;s a good
                                        chance one of the three of us picks up.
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
                                            <li><Link href="/subscription">Weekly plans</Link></li>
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

                <MeetTheTeam number="02" />
            </main>
            <Footer />
        </>
    );
}
