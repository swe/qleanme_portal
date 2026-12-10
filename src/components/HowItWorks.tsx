import { site } from '@/content/site';
import SectionTitle from './SectionTitle';

const STEPS = [
    {
        title: 'Tell us about your place',
        text: 'Pick your clean, your date and your address. Your price updates as you go.',
    },
    {
        title: 'Book and pay online',
        text: 'Pay by card through Stripe. Your booking is confirmed once the payment goes through.',
    },
    {
        title: 'Get on with your day',
        text: `We confirm access the day before and text when we're on the way. Not quite right? Tell us within ${site.reCleanWindowHours} hours and we'll come back.`,
    },
] as const;

export default function HowItWorks({ number }: { number?: string }) {
    return (
        <section className="mil-p-0-15" id="how-it-works" aria-labelledby="how-it-works-title">
            <div className="container">
                <SectionTitle id="how-it-works-title" number={number}>
                    Getting clean is easy.
                </SectionTitle>
                <ol className="row q-plain-list">
                    {STEPS.map((step, i) => (
                        <li key={step.title} className="col-md-4 mil-mb-15">
                            <div className={`mil-step-card mil-bg-m-4 mil-br-md ${i < STEPS.length - 1 ? 'mil-step-line' : ''}`}>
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
    );
}
