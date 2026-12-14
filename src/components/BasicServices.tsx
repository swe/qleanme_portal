import Link from 'next/link';
import { ADDON_OPTIONS, formatCad, startingPrice, type CleaningId } from '@/lib/pricing';
import SectionTitle from './SectionTitle';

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

export default function BasicServices({ number = '01' }: { number?: string }) {
    return (
        <section className="mil-p-f-15" id="services" aria-labelledby="services-title">
            <div className="container">
                <SectionTitle id="services-title" number={number}>
                    Pick your pleasure.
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
                    price. Want it on repeat?{' '}
                    <Link href="/subscription" className="mil-a-2">See recurring plans</Link>.
                </p>

                <div className="q-extras mil-bg-m-4 mil-br-md">
                    <h3 className="mil-fs-30 mil-lh-110 mil-mb-20">
                        Extras, if you&apos;re into that.
                    </h3>
                    <ul className="q-extras-list">
                        {ADDON_OPTIONS.map((option) => (
                            <li key={option.id}>
                                <span className="q-extras-name">{option.label}</span>
                                <span className="q-extras-price">+{formatCad(option.price)}</span>
                                <span className="q-extras-detail">{option.detail}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="q-note mil-mt-15">
                        Prices before GST. Tick them in the calculator. A move-out clean already covers the fridge, oven
                        and cabinets, so the calculator only shows the extras that make sense for each clean.
                    </p>
                </div>
            </div>
        </section>
    );
}
