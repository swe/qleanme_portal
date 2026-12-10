import Image from 'next/image';
import { founders, foundersReady } from '@/content/site';
import SectionTitle from './SectionTitle';

function initials(name: string) {
    const clean = name.replace(/[[\]]/g, '').trim();
    if (!clean || clean.toLowerCase().startsWith('founder')) return 'Q';
    return clean
        .split(/\s+/)
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
}

export default function MeetTheTeam({ number }: { number?: string }) {
    if (!foundersReady) return null;

    return (
        <section className="mil-p-0-15" id="founders" aria-labelledby="founders-title">
            <div className="container">
                <SectionTitle id="founders-title" number={number}>
                    The three of us
                </SectionTitle>
                <p className="mil-fs-20 mil-lh-160 mil-mb-60 q-measure">
                    QleanMe is small on purpose. There are three founders and you can reach any of us. Here&apos;s who
                    does what.
                </p>
                <div className="row">
                    {founders.map((founder) => (
                        <div key={founder.id} className="col-md-6 col-lg-4 mil-mb-15">
                            <article className="q-founder mil-bg-m-4 mil-br-md">
                                <div className="q-founder-photo">
                                    {founder.photo ? (
                                        <Image
                                            src={founder.photo}
                                            alt={founder.name}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    ) : (
                                        <span aria-hidden="true">{initials(founder.name)}</span>
                                    )}
                                </div>
                                <p className="q-founder-role">{founder.role}</p>
                                <h3 className="mil-fs-28 mil-lh-120 mil-mb-15">{founder.name}</h3>
                                <p className="mil-fs-18 mil-fw-600 mil-mb-20">{founder.focus}</p>
                                <p className="mil-fs-18 mil-lh-160 q-muted">{founder.note}</p>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
