import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import FAQ from '@/components/FAQ';
import HowItWorks from '@/components/HowItWorks';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import BookingFlow from '@/components/booking/BookingFlow';
import { areaBySlug, areaPath, areas } from '@/content/areas';
import { services } from '@/content/services';
import { site } from '@/content/site';
import { formatCad, startingPrice } from '@/lib/pricing';
import { areaJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';
import { withDot } from '@/components/HeadingDot';

export const dynamicParams = false;

export function generateStaticParams() {
    return areas.map((area) => ({ slug: area.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const area = areaBySlug((await params).slug);
    if (!area) return {};
    return pageMetadata(`Condo cleaning in ${area.name}, Vancouver`, area.metaDescription, areaPath(area));
}

export default async function AreaPage({ params }: Props) {
    const area = areaBySlug((await params).slug);
    if (!area) notFound();

    const serviceList = Object.values(services);
    const otherAreas = areas.filter((other) => other.slug !== area.slug);

    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title="Condo cleaning in"
                    titleEnd={area.name}
                    intro={
                        <p>
                            Regular, deep, after-party and move-out condo cleans in {area.name}, from{' '}
                            {formatCad(startingPrice('regular'))} + GST.{' '}
                            <a href="#booking" className="mil-a-2">
                                Get a price for your place
                            </a>
                            .
                        </p>
                    }
                    aside={
                        <div className="q-pass">
                            <p className="q-pass-kicker">All access</p>
                            <p className="q-pass-name">{area.name}</p>
                            <ul>
                                <li>Condos only</li>
                                <li>Concierge friendly</li>
                                <li>You don&apos;t have to be home</li>
                            </ul>
                            <p className="q-pass-foot">Downtown Vancouver</p>
                        </div>
                    }
                />

                <section className="mil-p-f-15" id="scroll" aria-labelledby="area-about">
                    <div className="container">
                        <SectionTitle id="area-about" number="01">
                            Life in {area.name}.
                        </SectionTitle>
                        <div className="row">
                            <div className="col-lg-8 mil-mb-30">
                                {area.intro.map((paragraph) => (
                                    <p key={paragraph} className="mil-fs-20 mil-lh-160 mil-mb-20">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mil-p-0-15" aria-labelledby="area-neighbourhoods">
                    <div className="container">
                        <SectionTitle id="area-neighbourhoods" number="02">
                            Pockets we clean
                        </SectionTitle>
                        <ul className="row q-plain-list q-neighbourhoods">
                            {area.spots.map((hood) => (
                                <li key={hood.name} className="col-sm-6 col-lg-4 mil-mb-15">
                                    <div className="mil-bg-m-4 mil-br-md q-neighbourhood">
                                        <strong>{hood.name}</strong>
                                        <span>{hood.note}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <p className="q-note mil-mt-15">Not on the list? If your postal code starts {site.serviceArea.postalPrefixes.join(', ')}, we cover it.</p>
                    </div>
                </section>

                <section className="mil-p-0-15" aria-labelledby="area-tips">
                    <div className="container">
                        <SectionTitle id="area-tips" number="03">
                            Good to know
                        </SectionTitle>
                        <ul className="row q-plain-list">
                            {area.tips.map((tip) => (
                                <li key={tip.title} className="col-md-4 mil-mb-15">
                                    <div className="mil-step-card mil-bg-m-4 mil-br-md q-area-tip">
                                        <h3 className="mil-fs-24 mil-lh-110 mil-mb-15">{tip.title}</h3>
                                        <p className="mil-lh-160">{tip.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="mil-p-0-15" aria-labelledby="area-services">
                    <div className="container">
                        <SectionTitle id="area-services" number="04">
                            What we clean in {area.name}
                        </SectionTitle>
                        <ul className="row q-plain-list">
                            {serviceList.map((service) => (
                                <li key={service.id} className="col-md-6 col-lg-3 mil-mb-15">
                                    <Link href={service.path} className="mil-step-card mil-bg-m-4 mil-br-md q-area-service">
                                        <h3 className="mil-fs-28 mil-lh-110 mil-mb-15">
                                            {service.heroTitle} {service.heroTitleEnd}
                                        </h3>
                                        <p className="mil-lh-160 mil-mb-15">{area.cleans[service.id]}</p>
                                        <p>From {formatCad(startingPrice(service.id))} + GST</p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <HowItWorks number="05" />

                <BookingFlow number="06" title={`How much for a clean in ${area.name}?`} />

                <FAQ number="07" items={area.faq} title={`Questions from ${area.name}.`} />

                <section className="mil-p-0-15" aria-labelledby="area-others">
                    <div className="container">
                        <h2 id="area-others" className="mil-fs-24 mil-mb-20">
                            {withDot('Also downtown')}
                        </h2>
                        <ul className="q-areas">
                            {otherAreas.map((other) => (
                                <li key={other.slug} className="q-pill-light">
                                    <Link href={areaPath(other)}>
                                        {other.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </main>
            <Footer />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(areaJsonLd(area.name, areaPath(area))) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(area.faq)) }} />
        </>
    );
}
