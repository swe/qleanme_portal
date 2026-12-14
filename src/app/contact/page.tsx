import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';
import { site } from '@/content/site';
import { areaPath, areas } from '@/content/areas';
import Icon from '@/components/icons/Icon';
import { withDot } from '@/components/HeadingDot';

export const metadata: Metadata = pageMetadata('Contact', `Questions about condo cleaning in Downtown Vancouver? Call ${site.phone.display}, email ${site.email}, or slide into our inbox.`, '/contact');

function TextThread() {
    return (
        <div className="q-thread" aria-hidden="true">
            <p className="q-thread-time">Sat 1:12 AM</p>
            <p className="q-bubble is-you">u up?</p>
            <p className="q-bubble is-you">my place is a crime scene</p>
            <p className="q-bubble is-us">We&apos;re up. Tomorrow at 10?</p>
            <p className="q-bubble is-you">yes pls</p>
        </div>
    );
}

function Turf() {
    return (
        <div className="q-turf mil-br-md">
            <h3 className="mil-fs-30 mil-lh-110 mil-mb-20">{withDot('Our turf')}</h3>
            <p className="mil-mb-30">Downtown Vancouver and nowhere else. If your condo is here, we&apos;re in.</p>
            <ul className="q-areas mil-mb-30">
                {areas.map((area) => (
                    <li key={area.slug}>
                        <Link href={areaPath(area)}>{area.name}</Link>
                    </li>
                ))}
            </ul>
            <p className="q-turf-postal">Postal codes starting {site.serviceArea.postalPrefixes.join(', ')}</p>
        </div>
    );
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string | string[] }> }) {
    const { topic } = await searchParams;
    const initialTopic = typeof topic === 'string' ? topic.slice(0, 80) : '';

    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title="Slide into"
                    titleEnd="our inbox"
                    intro={
                        <p>
                            Write to <a href={`mailto:${site.email}`} className="mil-a-2">{site.email}</a> or call{' '}
                            <a href={site.phone.href} className="mil-a-2">{site.phone.display}</a>, {site.hours}. We
                            answer fast. Faster than your last date did.
                        </p>
                    }
                    aside={<TextThread />}
                />

                <section className="mil-p-0-15" id="write" aria-labelledby="contact-title">
                    <div className="container">
                        <SectionTitle id="contact-title" number="01">
                            Say something.
                        </SectionTitle>
                        <div className="row">
                            <div className="col-lg-7 mil-mb-15">
                                <ContactForm initialTopic={initialTopic} />
                            </div>
                            <div className="col-lg-5 mil-mb-15">
                                <Turf />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mil-p-0-f" aria-labelledby="info-title">
                    <div className="container">
                        <SectionTitle id="info-title" number="02">
                            Other ways to reach us
                        </SectionTitle>
                        <div className="mil-features mil-bg-m-4 mil-br-md">
                            <div className="row">
                                <div className="col-lg-4 mil-tac mil-mb-60">
                                    <Icon name="envelope" className="q-contact-icon" />
                                    <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Email</h3>
                                    <a href={`mailto:${site.email}`} className="mil-fs-20 mil-a-2">{site.email}</a>
                                    <p className="q-note mil-mt-15">We reply the same day, usually sooner.</p>
                                </div>
                                <div className="col-lg-4 mil-tac mil-mb-60">
                                    <Icon name="phone" className="q-contact-icon" />
                                    <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Call</h3>
                                    <a href={site.phone.href} className="mil-fs-20 mil-a-2">{site.phone.display}</a>
                                    <p className="q-note mil-mt-15">{site.phone.note}. {site.hours}</p>
                                </div>
                                <div className="col-lg-4 mil-tac mil-mb-60">
                                    <Icon name="location-dot" className="q-contact-icon" />
                                    <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Where</h3>
                                    <p className="mil-fs-20 mil-lh-160">{site.serviceArea.name} condos. Only.</p>
                                    <p className="q-note mil-mt-15">No office to visit. We come to you.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
