import Link from 'next/link';
import { plans } from '@/content/plans';
import { formatCad } from '@/lib/pricing';
import SectionTitle from './SectionTitle';

export default function Subscription({ number, showIntro = true }: { number?: string; showIntro?: boolean }) {
    return (
        <section className="mil-p-0-15" id="plans" aria-labelledby="plans-title">
            <div className="container">
                <SectionTitle id="plans-title" number={number}>
                    Ready to commit?
                </SectionTitle>
                {showIntro && (
                    <p className="mil-fs-20 mil-lh-160 mil-mb-60 q-measure">
                        We hold your time slot and, when we can, your cleaner. Plans are set up by email or phone, so we can
                        check your condo first.
                    </p>
                )}
                <div className="row">
                    {plans.map((plan) => (
                        <div key={plan.id} className="col-md-6 col-lg-4 mil-mb-15">
                            <div className="mil-subscription-card mil-bg-m-4 mil-br-md">
                                <div className={`mil-card-head ${plan.accent}`}>
                                    <h3 className={`mil-fs-24 ${plan.accent === 'mil-bg-a-1' ? 'mil-m-1' : 'mil-m-4'}`}>{plan.name}</h3>
                                </div>
                                <div className="mil-card-body">
                                    <p className="mil-m-1 mil-fs-20 mil-fw-600 mil-mb-15">
                                        from $<span className="mil-fs-52">{Math.floor(plan.pricePerMonth / 100)}</span>
                                        .{String(plan.pricePerMonth % 100).padStart(2, '0')}{' '}
                                        <span className="mil-fw-400 mil-fs-16">/month + GST</span>
                                    </p>
                                    <p className="mil-mb-10">
                                        {plan.visits}, {formatCad(Math.round(plan.pricePerMonth / plan.visitsPerMonth))} a visit
                                    </p>
                                    <p className="mil-mb-30 q-muted">{plan.fits}</p>
                                    <div className="mil-dots mil-mb-30" aria-hidden="true"></div>
                                    <ul className="mil-check-list mil-mb-40">
                                        {plan.includes.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                    <Link
                                        href={`/contact?topic=${encodeURIComponent(`${plan.name} plan`)}#write`}
                                        className="mil-btn mil-sm mil-bg-m-3 mil-br-xl mil-hover-bri-105"
                                        aria-label={`Start this plan: ${plan.name}`}
                                    >
                                        Start this plan
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {showIntro && (
                    <p className="q-note mil-mt-15">
                        Monthly prices, plus 5% GST. They come from the same calculator as a one-off clean, with 5% off
                        every two weeks and 10% off weekly. Bigger condo? We&apos;ll quote it when we set the plan up.
                    </p>
                )}
            </div>
        </section>
    );
}
