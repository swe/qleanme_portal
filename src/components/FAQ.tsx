"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function FAQ() {
    const [openItem, setOpenItem] = useState<number | null>(null);

    const toggleItem = (index: number) => {
        setOpenItem(prev => prev === index ? null : index);
    };
    return (
        <section className="mil-p-0-30" id="faq">
            <div className="container">
                <div className="mil-section-title mil-mb-f">
                    <h2 className="mil-fs-36">FAQ</h2>
                    <div className="mil-dots"></div>
                    <b className="mil-fs-24">08</b>
                </div>
                <div className="row mil-mb-60">
                    <div className="col-lg-6">
                        <div className="mil-mb-15">
                            <button 
                                className={`mil-accordion mil-fw-600 mil-fs-20 ${openItem === 0 ? 'mil-active' : ''}`}
                                onClick={() => toggleItem(0)}
                            >
                                What cleaning services do you offer?
                                <span className={`mil-icon mil-sm mil-bg-m-3 ${openItem === 0 ? 'mil-rotated' : ''}`}>+</span>
                            </button>
                            <div className={`mil-panel ${openItem === 0 ? 'mil-panel-open' : ''}`}>
                                <p className="mil-lh-160 mil-fs-18">We offer a wide range of services, including
                                    residential cleaning, office cleaning, deep cleaning, move-in/move-out cleaning, and
                                    specialized cleaning such as carpet and upholstery cleaning.</p>
                            </div>
                        </div>
                        <div className="mil-mb-15">
                            <button 
                                className={`mil-accordion mil-fw-600 mil-fs-20 ${openItem === 1 ? 'mil-active' : ''}`}
                                onClick={() => toggleItem(1)}
                            >
                                Do you use eco-friendly cleaning products?
                                <span className={`mil-icon mil-sm mil-bg-m-3 ${openItem === 1 ? 'mil-rotated' : ''}`}>+</span>
                            </button>
                            <div className={`mil-panel ${openItem === 1 ? 'mil-panel-open' : ''}`}>
                                <p className="mil-lh-160 mil-fs-18">Yes, we prioritize the health and safety of our
                                    clients and the environment. We offer eco-friendly cleaning solutions that are safe
                                    for children, pets, and people with allergies.</p>
                            </div>
                        </div>
                        <div className="mil-mb-15">
                            <button 
                                className={`mil-accordion mil-fw-600 mil-fs-20 ${openItem === 2 ? 'mil-active' : ''}`}
                                onClick={() => toggleItem(2)}
                            >
                                How do I schedule a cleaning service?
                                <span className={`mil-icon mil-sm mil-bg-m-3 ${openItem === 2 ? 'mil-rotated' : ''}`}>+</span>
                            </button>
                            <div className={`mil-panel ${openItem === 2 ? 'mil-panel-open' : ''}`}>
                                <p className="mil-lh-160 mil-fs-18">You can easily schedule a cleaning service through our
                                    website or by giving us a call. Just choose your preferred date and time, and we&apos;ll
                                    handle the rest!</p>
                            </div>
                        </div>
                        <div className="mil-mb-15">
                            <button 
                                className={`mil-accordion mil-fw-600 mil-fs-20 ${openItem === 3 ? 'mil-active' : ''}`}
                                onClick={() => toggleItem(3)}
                            >
                                Do I need to be home during the cleaning?
                                <span className={`mil-icon mil-sm mil-bg-m-3 ${openItem === 3 ? 'mil-rotated' : ''}`}>+</span>
                            </button>
                            <div className={`mil-panel ${openItem === 3 ? 'mil-panel-open' : ''}`}>
                                <p className="mil-lh-160 mil-fs-18">It&apos;s entirely up to you! Some of our clients prefer to
                                    be home, while others provide us with access instructions. Rest assured, our cleaners
                                    are trustworthy and professional.</p>
                            </div>
                        </div>
                        <div className="mil-mb-15">
                            <button 
                                className={`mil-accordion mil-fw-600 mil-fs-20 ${openItem === 4 ? 'mil-active' : ''}`}
                                onClick={() => toggleItem(4)}
                            >
                                What should I do before the cleaners arrive?
                                <span className={`mil-icon mil-sm mil-bg-m-3 ${openItem === 4 ? 'mil-rotated' : ''}`}>+</span>
                            </button>
                            <div className={`mil-panel ${openItem === 4 ? 'mil-panel-open' : ''}`}>
                                <p className="mil-lh-160 mil-fs-18">We recommend tidying up personal items and valuables
                                    before the cleaners arrive. This helps us focus on the cleaning tasks more
                                    efficiently.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="mil-mb-15">
                            <button 
                                className={`mil-accordion mil-fw-600 mil-fs-20 ${openItem === 5 ? 'mil-active' : ''}`}
                                onClick={() => toggleItem(5)}
                            >
                                Are your cleaners insured and background-checked?
                                <span className={`mil-icon mil-sm mil-bg-m-3 ${openItem === 5 ? 'mil-rotated' : ''}`}>+</span>
                            </button>
                            <div className={`mil-panel ${openItem === 5 ? 'mil-panel-open' : ''}`}>
                                <p className="mil-lh-160 mil-fs-18">Yes, all of our cleaners are fully insured and undergo
                                    thorough background checks to ensure your peace of mind.</p>
                            </div>
                        </div>
                        <div className="mil-mb-15">
                            <button 
                                className={`mil-accordion mil-fw-600 mil-fs-20 ${openItem === 6 ? 'mil-active' : ''}`}
                                onClick={() => toggleItem(6)}
                            >
                                What happens if I&apos;m not satisfied with the cleaning?
                                <span className={`mil-icon mil-sm mil-bg-m-3 ${openItem === 6 ? 'mil-rotated' : ''}`}>+</span>
                            </button>
                            <div className={`mil-panel ${openItem === 6 ? 'mil-panel-open' : ''}`}>
                                <p className="mil-lh-160 mil-fs-18">Customer satisfaction is our top priority. If you&apos;re
                                    not completely happy with the service, please contact us within 24 hours, and we&apos;ll
                                    arrange a re-cleaning free of charge.</p>
                            </div>
                        </div>
                        <div className="mil-mb-15">
                            <button 
                                className={`mil-accordion mil-fw-600 mil-fs-20 ${openItem === 7 ? 'mil-active' : ''}`}
                                onClick={() => toggleItem(7)}
                            >
                                Can I customize the cleaning service to fit my needs?
                                <span className={`mil-icon mil-sm mil-bg-m-3 ${openItem === 7 ? 'mil-rotated' : ''}`}>+</span>
                            </button>
                            <div className={`mil-panel ${openItem === 7 ? 'mil-panel-open' : ''}`}>
                                <p className="mil-lh-160 mil-fs-18">Absolutely! We offer flexible cleaning plans that can
                                    be tailored to meet your specific needs. Whether it&apos;s a particular area that needs
                                    extra attention or special instructions, we&apos;ve got you covered.</p>
                            </div>
                        </div>
                        <div className="mil-mb-15">
                            <button 
                                className={`mil-accordion mil-fw-600 mil-fs-20 ${openItem === 8 ? 'mil-active' : ''}`}
                                onClick={() => toggleItem(8)}
                            >
                                Do you offer discounts for regular cleaning services?
                                <span className={`mil-icon mil-sm mil-bg-m-3 ${openItem === 8 ? 'mil-rotated' : ''}`}>+</span>
                            </button>
                            <div className={`mil-panel ${openItem === 8 ? 'mil-panel-open' : ''}`}>
                                <p className="mil-lh-160 mil-fs-18">Yes, we offer special pricing for recurring cleaning
                                    services. Whether you need weekly, bi-weekly, or monthly cleaning, we have{' '}
                                    <Link href="/packages" className="mil-text-link mil-a-1">
                                        Packages
                                    </Link> that
                                    provide great value.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-6 mil-mb-30">
                        <p className="mil-lh-160 mil-fs-18">Didn&apos;t find the answer to your question? Visit our Contact
                            page and let us help! We&apos;re here to provide the information you need. Reach out to us anytime
                            – we&apos;d love to assist you!</p>
                    </div>
                    <div className="col-lg-6 mil-jce mil-sm-jcs mil-mb-30">
                        <Link href="/contact" className="mil-btn mil-bg-m-2-light mil-br-xl mil-hover-bg-a-1 mil-hover-scale mil-icon-btn">
                            Contact us<i className="fa-solid fa-envelope mil-bg-m-4 mil-m-1"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}