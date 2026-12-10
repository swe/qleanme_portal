import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import BookingFlow from '@/components/booking/BookingFlow';
import { areaBySlug, areaPath, areas } from '@/content/areas';
import { services } from '@/content/services';
import { formatCad, startingPrice } from '@/lib/pricing';
import { areaJsonLd, pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
    return areas.map((area) => ({ slug: area.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const area = areaBySlug((await params).slug);
    if (!area) return {};
    return pageMetadata(`House cleaning in ${area.city}, BC`, area.metaDescription, areaPath(area));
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
                    title="Cleaning in"
                    titleEnd={area.city}
                    intro={
                        <p>
                            Regular, deep and move-out cleans in {area.city}, from{' '}
                            {formatCad(startingPrice('regular'), { decimals: false })}, tax included.{' '}
                            <a href="#booking" className="mil-a-2">
                                See the price for your place
                            </a>
                            .
                        </p>
                    }
                />

                <section className="mil-p-f-15" id="scroll" aria-labelledby="area-about">
                    <div className="container">
                        <SectionTitle id="area-about" number="01">
                            {area.city}
                        </SectionTitle>
                        <div className="row">
                            <div className="col-lg-7 mil-mb-30">
                                {area.intro.map((paragraph) => (
                                    <p key={paragraph} className="mil-fs-20 mil-lh-160 mil-mb-20">
                                        {paragraph}
                                    </p>
                                ))}
                                <h3 className="mil-fs-24 mil-mt-30 mil-mb-15">{area.localNote.title}</h3>
                                <p className="mil-fs-18 mil-lh-160">{area.localNote.text}</p>
                            </div>
                            <div className="col-lg-5 mil-mb-30">
                                <div className="mil-bg-m-4 mil-br-md q-promise">
                                    <h3 className="mil-fs-24 mil-mb-20">Neighbourhoods we clean</h3>
                                    <ul className="q-areas">
                                        {area.neighbourhoods.map((name) => (
                                            <li key={name} className="q-pill-light">
                                                {name}
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="q-note mil-mt-15">Not on the list? If it&apos;s in {area.city}, we cover it.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mil-p-0-15" aria-labelledby="area-services">
                    <div className="container">
                        <SectionTitle id="area-services" number="02">
                            What we do here
                        </SectionTitle>
                        <ul className="row q-plain-list">
                            {serviceList.map((service) => (
                                <li key={service.id} className="col-md-4 mil-mb-15">
                                    <Link href={service.path} className="mil-step-card mil-bg-m-4 mil-br-md q-area-service">
                                        <h3 className="mil-fs-28 mil-lh-110 mil-mb-15">
                                            {service.heroTitle} {service.heroTitleEnd}
                                        </h3>
                                        <p>From {formatCad(startingPrice(service.id), { decimals: false })}, tax included</p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <BookingFlow number="03" title={`Your price in ${area.city}`} />

                <section className="mil-p-0-15" aria-labelledby="area-others">
                    <div className="container">
                        <h2 id="area-others" className="mil-fs-24 mil-mb-20">
                            We also clean in
                        </h2>
                        <ul className="q-areas">
                            {otherAreas.map((other) => (
                                <li key={other.slug} className="q-pill-light">
                                    <Link href={areaPath(other)}>
                                        {other.city}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </main>
            <Footer />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(areaJsonLd(area.city, areaPath(area))) }} />
        </>
    );
}
