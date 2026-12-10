'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/content/site';
import { formatCad, startingPrice } from '@/lib/pricing';
import DiscountPopup from './DiscountPopup';
import Icon from '@/components/icons/Icon';

const DISCOUNT_DISMISSED_KEY = 'cleaningus:discount-dismissed';
const DISCOUNT_DELAY_MS = 15_000;

function wasDiscountDismissed(): boolean {
    try {
        return localStorage.getItem(DISCOUNT_DISMISSED_KEY) === '1';
    } catch {
        return false;
    }
}

function Star({ position }: { position: 'start' | 'end' }) {
    return (
        <svg width="89" height="89" viewBox="0 0 89 89" fill="none" xmlns="http://www.w3.org/2000/svg" className={`mil-text-star mil-sm-hidden q-star-${position}`} aria-hidden="true">
            <rect x="42.1406" y="13.0017" width="3.46874" height="62.7841" fill="#F6D62D" />
            <rect x="13.0078" y="45.2607" width="3.46874" height="62.7841" transform="rotate(-90 13.0078 45.2607)" fill="#F6D62D" />
            <rect x="21.5859" y="22.8096" width="3.46874" height="62.7841" transform="rotate(-45 21.5859 22.8096)" fill="#F6D62D" />
            <rect x="22.8125" y="67.2046" width="3.46874" height="62.7841" transform="rotate(-135 22.8125 67.2046)" fill="#F6D62D" />
        </svg>
    );
}

export default function Hero() {
    const [isDiscountOpen, setIsDiscountOpen] = useState(false);

    useEffect(() => {
        if (wasDiscountDismissed()) return;
        const timer = setTimeout(() => {
            if (!document.body.classList.contains('q-modal-open')) setIsDiscountOpen(true);
        }, DISCOUNT_DELAY_MS);
        return () => clearTimeout(timer);
    }, []);

    const closeDiscount = () => {
        setIsDiscountOpen(false);
        try {
            localStorage.setItem(DISCOUNT_DISMISSED_KEY, '1');
        } catch {
            /* private mode: the popup may show again next visit */
        }
    };

    return (
        <section className="mil-hero-5 mil-relative" id="top">
            <div className="mil-bg-img">
                <Image src="/img/hero-bg.jpg" alt="" fill priority sizes="100vw" className="mil-scale-img-top" />
            </div>
            <div className="mil-main-title mil-jcc mil-ais mil-column">
                <div className="container mil-column mil-jcb mil-h-100">
                    <div className="row mil-jcc mil-h-100 mil-aic">
                        <div className="col-lg-10 mil-column mil-aic mil-mb-f">
                            <h1 className="q-home-title">
                                <span className="mil-word-frame">
                                    <Star position="start" />
                                    <span className="mil-fs-100 mil-sm-fs-52 mil-lh-110 mil-m-3">Life&apos;s dirty.</span>
                                </span>
                                <span className="mil-word-frame mil-mb-30">
                                    <span className="mil-fs-100 mil-sm-fs-52 mil-lh-110 mil-m-3">
                                        We{' '}
                                        <Image
                                            src="/img/hero-img.jpg"
                                            alt=""
                                            width={240}
                                            height={93}
                                            priority
                                            className="mil-text-image mil-long mil-sm-hidden"
                                        />{' '}
                                        get it.
                                    </span>
                                    <Star position="end" />
                                </span>
                            </h1>
                            <p className="q-home-sub mil-m-3">Less cleaning. More living.</p>
                            <p className="mil-fs-22 mil-lh-160 mil-m-3 mil-tac q-home-intro">
                                Go out. Stay in. Sleep until noon. Do whatever makes you happy. We&apos;ll take care of
                                the mess.
                                <br />
                                <span className="q-home-intro-line">
                                    Professional home cleaning in Metro Vancouver, booked online in minutes.
                                </span>
                            </p>
                            <div className="q-hero-actions">
                                <Link href="#booking" className="mil-btn mil-lg mil-bg-a-1 mil-br-xl mil-hover-bri-105 mil-icon-btn">
                                    <span>Book a clean</span>
                                    <Icon name="arrow-down" className="mil-bg-m-1 mil-a-1" />
                                </Link>
                                <Link href="#booking" className="mil-btn mil-lg mil-bg-m-4 mil-br-xl mil-hover-bri-105 q-btn-ghost">
                                    <span>Get a price</span>
                                </Link>
                            </div>
                            <p className="q-hero-micro mil-m-3">No phone calls. No awkward quotes. Just a clean home.</p>
                        </div>
                    </div>
                    <div className="mil-hero-cards-frame">
                        <div className="row">
                            <div className="col-xl-5 mil-mb-15">
                                <div className="mil-hero-users-card mil-bg-a-2 mil-br-md">
                                    <p className="mil-fs-32 mil-fw-700 mil-m-4 mil-mb-20">
                                        From {formatCad(startingPrice('regular'), { decimals: false })}
                                    </p>
                                    <p className="mil-fs-18 mil-m-4">
                                        Supplies and tax are included. The calculator shows your exact price before
                                        you pay.
                                    </p>
                                </div>
                            </div>
                            <div className="col-xl-7 mil-mb-15">
                                <button
                                    type="button"
                                    className="mil-discount-card mil-hover-move q-card-button"
                                    onClick={() => setIsDiscountOpen(true)}
                                    aria-haspopup="dialog"
                                >
                                    <span className="mil-text-part mil-aic mil-bg-a-1">
                                        <span className="mil-aic">
                                            <span className="mil-dscnt-star mil-invert">
                                                <Image src="/img/star.svg" alt="" width={120} height={120} />
                                                <span className="mil-fs-40 mil-lh-100 mil-m-3 mil-fw-700">
                                                    {site.firstCleanDiscountPercent}%
                                                </span>
                                            </span>
                                            <span>
                                                <span className="mil-m-1 mil-mb-15 q-block">First time with us?</span>
                                                <span className="mil-fs-32 q-block mil-fw-600">
                                                    Take {site.firstCleanDiscountPercent}% off your first clean
                                                </span>
                                            </span>
                                        </span>
                                    </span>
                                    <span className="mil-dscnt-part">
                                        <Image src="/img/discount-light.svg" alt="" width={120} height={120} />
                                        <span className="mil-up-text mil-m-1">Claim my code</span>
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <DiscountPopup isOpen={isDiscountOpen} onClose={closeDiscount} />
        </section>
    );
}
