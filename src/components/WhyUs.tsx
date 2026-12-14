import { site } from '@/content/site';
import Icon from '@/components/icons/Icon';
import SectionTitle from './SectionTitle';

/**
 * Every promise here restates a policy already stated elsewhere on the site
 * (FAQ, booking flow, About), pulled from `site` so the numbers can't drift.
 */
const PROMISES = [
    {
        icon: 'circle-check',
        title: 'No surprises',
        text: 'You see your exact price before you book, GST and all. If a job turns out much bigger than booked, we\'ll ask before adding anything.',
    },
    {
        icon: 'wand-magic-sparkles',
        title: 'We come back',
        text: `Missed a spot? Tell us within ${site.reCleanWindowHours} hours and we'll come back and redo it at no charge.`,
    },
    {
        icon: 'couch',
        title: 'No awkward small talk',
        text: 'You don\'t need to be home. Leave a fob with the concierge or a lockbox code. We bring everything and text when we\'re on the way.',
    },
    {
        icon: 'envelope',
        title: 'Zero judgment',
        text: `Pizza boxes, a sink full of dishes, whatever happened Saturday. We've seen worse. Questions? ${site.email}.`,
    },
] as const;

export default function WhyUs({ number }: { number?: string }) {
    return (
        <section className="mil-p-0-15" id="why-us" aria-labelledby="why-us-title">
            <div className="container">
                <SectionTitle id="why-us-title" number={number}>
                    The fine print, minus the fine print.
                </SectionTitle>
                <div className="mil-features mil-bg-m-4 mil-br-md">
                    <div className="row">
                        {PROMISES.map((promise) => (
                            <div key={promise.title} className="col-md-6 col-lg-3 mil-tac mil-mb-30">
                                <Icon name={promise.icon} className="q-contact-icon" />
                                <h3 className="mil-fs-24 mil-mb-20 mil-lh-110">{promise.title}</h3>
                                <p className="mil-lh-160">{promise.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
