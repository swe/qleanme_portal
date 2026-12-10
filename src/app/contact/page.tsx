import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import ContactForm from '@/components/ContactForm';
import OfficeMap from '@/components/OfficeMap';
import { site } from '@/content/site';

export const metadata: Metadata = {
    title: 'Contact',
    description: `Call ${site.phone.display}, email ${site.email}, or send us a note. QleanMe home cleaning, Port Moody BC.`,
    alternates: { canonical: '/contact' },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string | string[] }> }) {
    const { topic } = await searchParams;
    const initialTopic = typeof topic === 'string' ? topic.slice(0, 80) : '';

    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title="Get in"
                    titleEnd="touch"
                    intro={
                        <p>
                            Calling is fastest. We&apos;re on <a href={site.phone.href} className="mil-a-2">{site.phone.display}</a>{' '}
                            (toll-free), {site.hours}. Or write and we&apos;ll get back to you within a few hours.
                        </p>
                    }
                />

                <section className="mil-p-0-15" id="write" aria-labelledby="contact-title">
                    <div className="container">
                        <SectionTitle id="contact-title" number="01">
                            Write to us
                        </SectionTitle>
                        <div className="row">
                            <div className="col-lg-6 mil-mb-15">
                                <ContactForm initialTopic={initialTopic} />
                            </div>
                            <div className="col-lg-6 mil-mb-15">
                                <OfficeMap />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mil-p-0-f" aria-labelledby="info-title">
                    <div className="container">
                        <SectionTitle id="info-title" number="02">
                            Other ways to reach us
                        </SectionTitle>
                        <div className="mil-features mil-bg-m-4 mil-br-md">
                            <div className="row">
                                <div className="col-lg-4 mil-tac mil-mb-60">
                                    <i className="fa-solid fa-phone q-contact-icon" aria-hidden="true"></i>
                                    <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Call</h3>
                                    <a href={site.phone.href} className="mil-fs-20 mil-a-2">{site.phone.display}</a>
                                    <p className="q-note mil-mt-15">{site.phone.note}. {site.hours}</p>
                                </div>
                                <div className="col-lg-4 mil-tac mil-mb-60">
                                    <i className="fa-solid fa-envelope q-contact-icon" aria-hidden="true"></i>
                                    <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Email</h3>
                                    <a href={`mailto:${site.email}`} className="mil-fs-20 mil-a-2">{site.email}</a>
                                    <p className="q-note mil-mt-15">We reply the same day, usually sooner.</p>
                                </div>
                                <div className="col-lg-4 mil-tac mil-mb-60">
                                    <i className="fa-solid fa-location-dot q-contact-icon" aria-hidden="true"></i>
                                    <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Office</h3>
                                    <address className="mil-fs-20 mil-lh-160">
                                        {site.address.street}
                                        <br />
                                        {site.address.city}, {site.address.region} {site.address.postalCode}
                                    </address>
                                    <p className="q-note mil-mt-15">{site.address.note}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
