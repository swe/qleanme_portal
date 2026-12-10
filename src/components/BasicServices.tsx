import Link from 'next/link';
import { formatCad, startingPrice, type CleaningId } from '@/lib/pricing';
import SectionTitle from './SectionTitle';

const SERVICES: { id: CleaningId; href: string; title: [string, string]; blurb: string; points: string[] }[] = [
    {
        id: 'regular',
        href: '/regular',
        title: ['Regular', 'cleaning'],
        blurb: 'The weekly or every-other-week reset.',
        points: ['Dusting', 'Floors vacuumed and mopped', 'Kitchen counters and sink', 'Bathrooms disinfected', 'Trash out'],
    },
    {
        id: 'deep',
        href: '/deep',
        title: ['Deep', 'cleaning'],
        blurb: 'For when it\'s been a while. Or spring.',
        points: ['Everything in a regular clean', 'Baseboards, vents, switches', 'Bathroom grout and glass', 'High and hard-to-reach spots', 'Inside windows'],
    },
    {
        id: 'move',
        href: '/moving',
        title: ['Move in/out', 'cleaning'],
        blurb: 'Empty place, inspection-ready.',
        points: ['A full deep clean', 'Inside cabinets and drawers', 'Inside oven and fridge', 'Every surface wiped down', 'Ready for the walk-through'],
    },
];

export default function BasicServices({ number = '01' }: { number?: string }) {
    return (
        <section className="mil-p-f-15" id="services" aria-labelledby="services-title">
            <div className="container">
                <SectionTitle id="services-title" number={number}>
                    What we clean
                </SectionTitle>
                <div className="row">
                    {SERVICES.map((service) => (
                        <div key={service.id} className="col-sm-6 col-xl-4 mil-mb-15">
                            <Link href={service.href} className="mil-service-card mil-bg-m-4 mil-br-md">
                                <div className="row">
                                    <div className="col-sm-7 mil-column mil-jcb">
                                        <h3 className="mil-fs-30 mil-mb-30 mil-lh-110">
                                            {service.title[0]} <br className="mil-sm-hidden" />
                                            {service.title[1]}
                                        </h3>
                                    </div>
                                    <div className="col-sm-5 mil-jce mil-sm-jcs">
                                        <span className="mil-m-1 mil-mb-30">
                                            from {formatCad(startingPrice(service.id), { decimals: false })}
                                        </span>
                                    </div>
                                    <p className="col-12 mil-fs-18 mil-mb-30 q-muted">{service.blurb}</p>
                                    <div className="mil-dots mil-mb-30" aria-hidden="true"></div>
                                    <div className="col-sm-12">
                                        <ul className="mil-check-list mil-mb-40">
                                            {service.points.map((point) => (
                                                <li key={point}>{point}</li>
                                            ))}
                                        </ul>
                                        <div className="mil-dots mil-mb-30" aria-hidden="true"></div>
                                        <span className="mil-btn mil-sm mil-bg-m-3 mil-br-xl mil-hover-bri-105 mil-hover-scale">
                                            What&apos;s included
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
                <p className="q-note mil-mt-15">
                    Prices include GST and are for a one-bedroom condo. Add inside windows, appliances or pet hair in the
                    calculator below. Want it every week? <Link href="/subscription" className="mil-a-2">See weekly plans</Link>.
                </p>
            </div>
        </section>
    );
}
