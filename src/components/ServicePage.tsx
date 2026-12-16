import Header from './Header';
import Footer from './Footer';
import PageHero from './PageHero';
import SectionTitle from './SectionTitle';
import BeforeAfter from './BeforeAfter';
import BookingFlow from './booking/BookingFlow';
import FAQ from './FAQ';
import Link from 'next/link';
import { formatCad, startingPrice } from '@/lib/pricing';
import { faqJsonLd, serviceJsonLd } from '@/lib/seo';
import { services, type ServiceContent } from '@/content/services';

function PriceTag({ cents }: { cents: number }) {
    return (
        <div className="q-price-tag">
            <span className="q-price-tag-hole" aria-hidden="true" />
            <p className="q-price-tag-from">From</p>
            <p className="q-price-tag-price">
                {formatCad(cents)} <span>+ GST</span>
            </p>
            <p className="q-price-tag-note">One-bedroom condo, one cleaner, supplies in the bag.</p>
            <a href="#booking" className="mil-btn mil-sm mil-bg-a-1 mil-br-xl mil-hover-bri-105">
                Price my place
            </a>
        </div>
    );
}

export default function ServicePage({ service }: { service: ServiceContent }) {
    const from = startingPrice(service.id);
    const others = Object.values(services).filter((other) => other.id !== service.id);
    const n = (i: number) => String(i + (service.sample ? 1 : 0)).padStart(2, '0');

    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title={service.heroTitle}
                    titleEnd={service.heroTitleEnd}
                    intro={<p>{service.tagline}</p>}
                    aside={<PriceTag cents={from} />}
                />

                <section className="mil-p-f-15" id="scroll" aria-labelledby="about-service">
                    <div className="container">
                        <SectionTitle id="about-service" number="01">
                            What you get
                        </SectionTitle>
                        <div className="row">
                            <div className="col-lg-7 mil-mb-30">
                                {service.intro.map((paragraph) => (
                                    <p key={paragraph} className="mil-fs-20 mil-lh-160 mil-mb-20">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                            <div className="col-lg-5 mil-mb-30">
                                <div className="mil-bg-m-4 mil-br-md q-promise">
                                    <h3 className="mil-fs-24 mil-mb-20">Good for</h3>
                                    <ul className="q-areas">
                                        {service.goodFor.map((item) => (
                                            <li key={item} className="q-pill-light">
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mil-p-0-15" aria-labelledby="included-title">
                    <div className="container">
                        <SectionTitle id="included-title" number="02">
                            Where we put our hands, room by room
                        </SectionTitle>
                        <div className="mil-includes mil-bg-m-4 mil-br-md q-includes">
                            <div className="row">
                                {service.rooms.map((room) => (
                                    <div key={room.name} className="col-lg-4 mil-mb-30">
                                        <h3 className="mil-fs-24 mil-mb-20">{room.name}</h3>
                                        <ul className="mil-check-list">
                                            {room.items.map((item) => (
                                                <li key={item} className="mil-fs-18 mil-mb-15">
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                            <p className="q-note">
                                <strong>Not included:</strong> {service.notIncluded}
                            </p>
                        </div>
                    </div>
                </section>

                {service.sample && (
                    <section className="mil-p-f-15" aria-labelledby="sample-title">
                        <div className="container">
                            <SectionTitle id="sample-title" number="03">
                                The morning after
                            </SectionTitle>
                            <BeforeAfter {...service.sample} />
                        </div>
                    </section>
                )}

                <section className={service.sample ? 'mil-p-0-15' : 'mil-p-f-15'} aria-labelledby="visit-title">
                    <div className="container">
                        <SectionTitle id="visit-title" number={n(3)}>
                            How it goes down
                        </SectionTitle>
                        <ol className="row q-plain-list">
                            {service.visit.map((step, i) => (
                                <li key={step.title} className="col-md-6 col-lg-3 mil-mb-15">
                                    <div className={`mil-step-card mil-bg-m-4 mil-br-md ${i < service.visit.length - 1 ? 'mil-step-line' : ''}`}>
                                        <div className="mil-fs-40 mil-ff-3 mil-a-2 mil-mb-20" aria-hidden="true">
                                            {String(i + 1).padStart(2, '0')}
                                        </div>
                                        <h3 className="mil-fs-28 mil-lh-110 mil-mb-15">{step.title}</h3>
                                        <p>{step.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section className="mil-p-0-15" aria-labelledby="prep-title">
                    <div className="container">
                        <SectionTitle id="prep-title" number={n(4)}>
                            Before we arrive
                        </SectionTitle>
                        <div className="row">
                            <div className="col-lg-8">
                                <div className="mil-includes mil-bg-m-4 mil-br-md q-includes">
                                    <ul className="mil-check-list q-prep">
                                        {service.prep.map((item) => (
                                            <li key={item} className="mil-fs-18">
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="q-note">
                                        Not sure about something? Put it in the notes when you book, or call us on the
                                        day before and we&apos;ll sort it out.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mil-p-0-15" aria-labelledby="others-title">
                    <div className="container">
                        <SectionTitle id="others-title" number={n(5)}>
                            Not your type?
                        </SectionTitle>
                        <ul className="row q-plain-list">
                            {others.map((other) => (
                                <li key={other.id} className="col-md-6 col-lg-4 mil-mb-15">
                                    <Link href={other.path} className="mil-step-card mil-bg-m-4 mil-br-md q-area-service">
                                        <h3 className="mil-fs-28 mil-lh-110 mil-mb-15">
                                            {other.heroTitle} {other.heroTitleEnd}
                                        </h3>
                                        <p className="mil-lh-160 mil-mb-15">{other.tagline}</p>
                                        <p>From {formatCad(startingPrice(other.id))} + GST</p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <BookingFlow initialCleaning={service.id} number={n(6)} />

                <FAQ number={n(7)} items={service.faq} title="Quick questions." />
            </main>
            <Footer />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(service.faq)) }} />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(serviceJsonLd(service.metaTitle, service.metaDescription, service.path, from)),
                }}
            />
        </>
    );
}
