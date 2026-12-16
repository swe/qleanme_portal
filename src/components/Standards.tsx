import { site, verifiedClaims } from '@/content/site';
import Icon from '@/components/icons/Icon';
import type { IconName } from '@/components/icons/paths';
import SectionTitle from './SectionTitle';

/** Insurance and background checks only show while `verifiedClaims` says we can prove them. */
const STANDARDS: { icon: IconName; title: string; text: string; show: boolean }[] = [
    {
        icon: 'user-check',
        title: 'Background-checked cleaners',
        text: 'Every cleaner is screened before entering your home.',
        show: verifiedClaims.backgroundChecked,
    },
    {
        icon: 'shield-halved',
        title: 'Fully insured',
        text: 'Your home and belongings are protected while we clean.',
        show: verifiedClaims.insured,
    },
    {
        icon: 'key',
        title: 'Secure access',
        text: 'Your keys, fobs and access details are handled with care.',
        show: true,
    },
    {
        icon: 'thumbs-up',
        title: 'Satisfaction guaranteed',
        text: `If we miss something, tell us within ${site.reCleanWindowHours} hours and we'll come back and make it right.`,
        show: true,
    },
];

export default function Standards({ number }: { number?: string }) {
    const shown = STANDARDS.filter((standard) => standard.show);
    const col = shown.length === 4 ? 'col-lg-3' : shown.length === 3 ? 'col-lg-4' : '';

    return (
        <section className="mil-p-0-15" id="standards" aria-labelledby="standards-title">
            <div className="container">
                <SectionTitle id="standards-title" number={number}>
                    Dirty jokes. Serious standards.
                </SectionTitle>
                <ul className="row q-plain-list">
                    {shown.map((standard) => (
                        <li key={standard.title} className={`col-md-6 ${col} mil-mb-15`}>
                            <div className="mil-step-card mil-bg-m-1 mil-br-md q-standard">
                                <Icon name={standard.icon} className="q-contact-icon" />
                                <h3 className="mil-fs-24 mil-lh-110 mil-m-4 mil-mb-15">{standard.title}</h3>
                                <p className="mil-lh-160 q-final-cta-text">{standard.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
