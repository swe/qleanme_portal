import Link from 'next/link';
import { ADDON_OPTIONS, formatCad, startingPrice, type CleaningId } from '@/lib/pricing';
import SectionTitle from './SectionTitle';
import { withDot } from './HeadingDot';

const SERVICES: { id: CleaningId; href: string; title: [string, string]; blurb: string; points: string[] }[] = [
    {
        id: 'regular',
        href: '/regular',
        title: ['Regular', 'cleaning'],
        blurb: 'Quick, regular, no strings attached. We keep your condo date-ready so you can stop pretending you\'ll do it this weekend.',
        points: ['Dusting', 'Floors vacuumed and mopped', 'Kitchen counters and sink', 'Bathrooms disinfected', 'Trash out'],
    },
    {
        id: 'deep',
        href: '/deep',
        title: ['Deep', 'cleaning'],
        blurb: 'When things have gone a little too far. We get into the spots you\'ve been pretending not to notice.',
        points: ['Everything in a regular clean', 'Baseboards, vents, switches', 'Bathroom grout and glass', 'High and hard-to-reach spots', 'Inside windows'],
    },
    {
        id: 'move',
        href: '/moving',
        title: ['Move in/out', 'cleaning'],
        blurb: 'It\'s not you, it\'s the lease. Leave the old place spotless, or start fresh in the new one, without lifting a finger.',
        points: ['A full deep clean', 'Inside cabinets and drawers', 'Inside oven and fridge', 'Every surface wiped down', 'Ready for the walk-through'],
    },
];

const AFTER_PARTY_POINTS = ['Cups, cans and bottles gone', 'Trash and recycling out', 'Spills and sticky floors scrubbed', 'Then a full deep clean'];

export default function BasicServices({ number = '01' }: { number?: string }) {
    return (
        <section className="mil-p-f-15" id="services" aria-labelledby="services-title">
            <div className="container">
                <SectionTitle id="services-title" number={number}>
                    Pick your pleasure.
                </SectionTitle>
                <Link href="/after-party" className="q-featured-service mil-bg-m-1 mil-br-md mil-mb-15">
                    <div className="q-featured-service-text">
                        <p className="q-featured-service-kicker">Our specialty</p>
                        <h3 className="mil-fs-48 mil-lh-110 mil-m-4 mil-mb-20">After-party cleaning</h3>
                        <p className="mil-fs-20 mil-lh-150 q-featured-service-tagline mil-mb-20">
                            What happens at your party stays at your party.
                        </p>
                        <p className="mil-fs-18 mil-lh-160 q-final-cta-text">
                            A full deep clean that starts with the cups, the bottles and the sticky floor. Same price as a
                            deep clean. No questions, no stories.
                        </p>
                    </div>
                    <div className="q-featured-service-side">
                        <ul className="mil-check-list">
                            {AFTER_PARTY_POINTS.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                        <p className="q-featured-service-price">from {formatCad(startingPrice('after-party'))}</p>
                        <span className="mil-btn mil-sm mil-bg-a-1 mil-br-xl mil-hover-bri-105 q-glow">
                            See what you get
                        </span>
                    </div>
                </Link>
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
                                        from {formatCad(startingPrice(service.id))}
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
                                    See what you get
                                </span>
                            </Link>
                        </div>
                    ))}
                </div>
                <p className="q-note mil-mt-15">
                    Prices are before 5% GST and are for a one-bedroom condo with one cleaner. Bigger place? The calculator below shows your exact
                    price.
                </p>

                <div className="q-extras mil-bg-m-4 mil-br-md">
                    <h3 className="mil-fs-30 mil-lh-110 mil-mb-20">
                        {withDot('Extras, if you\'re into that.')}
                    </h3>
                    <ul className="q-areas">
                        {ADDON_OPTIONS.map((option) => (
                            <li key={option.id} className="q-pill-light">
                                {option.label}
                            </li>
                        ))}
                        <li className="q-pill-light is-soon">And more to come&hellip;</li>
                    </ul>
                    <p className="q-note mil-mt-15">
                        Tick them in the calculator and your price updates. A move-out clean already covers the fridge,
                        oven and cabinets, so the calculator only shows the extras that make sense for each clean.
                    </p>
                </div>
            </div>
        </section>
    );
}
