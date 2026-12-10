import Header from './Header';
import Footer from './Footer';
import PageHero from './PageHero';
import SectionTitle from './SectionTitle';
import BeforeAfter from './BeforeAfter';
import BookingFlow from './booking/BookingFlow';
import { formatCad, startingPrice } from '@/lib/pricing';
import { serviceJsonLd } from '@/lib/seo';
import type { ServiceContent } from '@/content/services';

export default function ServicePage({ service }: { service: ServiceContent }) {
    const from = startingPrice(service.id);

    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title={service.heroTitle}
                    titleEnd={service.heroTitleEnd}
                    intro={
                        <p>
                            From {formatCad(from, { decimals: false })} for a one-bedroom condo, tax included.{' '}
                            <a href="#booking" className="mil-a-2">
                                See the price for your place
                            </a>
                            .
                        </p>
                    }
                />

                <section className="mil-p-f-15" id="scroll" aria-labelledby="about-service">
                    <div className="container">
                        <SectionTitle id="about-service" number="01">
                            What it is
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
                            What we do, room by room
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
                                Before and after
                            </SectionTitle>
                            <BeforeAfter {...service.sample} />
                        </div>
                    </section>
                )}

                <section className={service.sample ? 'mil-p-0-15' : 'mil-p-f-15'} aria-labelledby="visit-title">
                    <div className="container">
                        <SectionTitle id="visit-title" number={service.sample ? '04' : '03'}>
                            How it goes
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

                <BookingFlow initialCleaning={service.id} number={service.sample ? '05' : '04'} title="Your price" />
            </main>
            <Footer />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(serviceJsonLd(service.metaTitle, service.metaDescription, service.path, from)),
                }}
            />
        </>
    );
}
