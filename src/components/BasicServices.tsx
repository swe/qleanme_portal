import Link from 'next/link';
import { ADDON_OPTIONS, formatCad, startingPrice, type CleaningId } from '@/lib/pricing';
import SectionTitle from './SectionTitle';

const SERVICES: { id: CleaningId; href: string; title: [string, string]; blurb: string; points: string[] }[] = [
    {
        id: 'regular',
        href: '/regular',
        title: ['Regular', 'cleaning'],
        blurb: 'For when life gets busy and cleaning keeps getting pushed to next weekend. We\'ll keep your place looking good without getting in the way.',
        points: ['Dusting', 'Floors vacuumed and mopped', 'Kitchen counters and sink', 'Bathrooms disinfected', 'Trash out'],
    },
    {
        id: 'deep',
        href: '/deep',
        title: ['Deep', 'cleaning'],
        blurb: 'When things have gone a little too far. We tackle the spots you\'ve been pretending not to notice.',
        points: ['Everything in a regular clean', 'Baseboards, vents, switches', 'Bathroom grout and glass', 'High and hard-to-reach spots', 'Inside windows'],
    },
    {
        id: 'move',
        href: '/moving',
        title: ['Move in/out', 'cleaning'],
        blurb: 'New place? Old place? Either way, leave the mess to us. You\'ve got enough boxes to deal with.',
        points: ['A full deep clean', 'Inside cabinets and drawers', 'Inside oven and fridge', 'Every surface wiped down', 'Ready for the walk-through'],
    },
];

export default function BasicServices({ number = '01' }: { number?: string }) {
    return (
        <section className="mil-p-f-15" id="services" aria-labelledby="services-title">
            <div className="container">
                <SectionTitle id="services-title" number={number}>
                    Pick your clean.
                </SectionTitle>
                <div className="row">
                    {SERVICES.map((service) => (
                        <div key={service.id} className="col-sm-6 col-lg-4 mil-mb-15">
                            <Link href={service.href} className="mil-service-card q-service-card mil-bg-m-4 mil-br-md">
                                <div className="q-service-card-head mil-mb-30">
                                    <h3 className="mil-fs-30 mil-lh-110">
                                        {service.title[0]} <br className="mil-sm-hidden" />
                                        {service.title[1]}
                                    </h3>
                                    <span className="mil-m-1">
                                        from {formatCad(startingPrice(service.id), { decimals: false })}
                                    </span>
                                </div>
                                <p className="mil-fs-18 mil-mb-30 q-muted q-service-card-blurb">{service.blurb}</p>
                                <div className="mil-dots mil-mb-30" aria-hidden="true"></div>
                                <ul className="mil-check-list mil-mb-40">
                                    {service.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                                <div className="mil-dots mil-mb-30" aria-hidden="true"></div>
                                <span className="mil-btn mil-sm mil-bg-m-3 mil-br-xl mil-hover-bri-105 mil-hover-scale q-service-card-btn">
                                    See what&apos;s included
                                </span>
                            </Link>
                        </div>
                    ))}
                </div>
                <p className="q-note mil-mt-15">
                    Prices include GST and are for a one-bedroom condo. Bigger place? The calculator below shows your exact
                    price. Want it on repeat?{' '}
                    <Link href="/subscription" className="mil-a-2">See recurring plans</Link>.
                </p>

                <div className="q-extras mil-bg-m-4 mil-br-md">
                    <h3 className="mil-fs-30 mil-lh-110 mil-mb-15">
                        A little extra.
                    </h3>
                    <p className="mil-fs-18 mil-lh-160 mil-mb-20 q-measure">
                        Some things need a little extra attention. Add what you need, skip what you don&apos;t.
                    </p>
                    <ul className="q-areas">
                        {ADDON_OPTIONS.map((option) => (
                            <li key={option.id} className="q-pill-light">
                                {option.label}
                            </li>
                        ))}
                    </ul>
                    <p className="q-note mil-mt-15">
                        Add them in the calculator and your price updates. Extras apply to regular and deep cleans. Move
                        in/out cleans already include the inside of the oven, fridge and cabinets.
                    </p>
                </div>
            </div>
        </section>
    );
}
