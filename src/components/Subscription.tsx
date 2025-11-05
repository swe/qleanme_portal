'use client';

import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';

export default function Subscription() {
    const rowRef = useRef<HTMLDivElement>(null);
    const [overlayStyle, setOverlayStyle] = useState<React.CSSProperties>({});

    useEffect(() => {
        const updateOverlayPosition = () => {
            if (rowRef.current) {
                const rect = rowRef.current.getBoundingClientRect();
                const sectionRect = rowRef.current.closest('section')?.getBoundingClientRect();
                if (sectionRect) {
                    setOverlayStyle({
                        top: `${rect.top - sectionRect.top - 20}px`,
                        height: `${rect.height + 30}px`,
                    });
                }
            }
        };

        updateOverlayPosition();
        window.addEventListener('resize', updateOverlayPosition);
        return () => window.removeEventListener('resize', updateOverlayPosition);
    }, []);

    return (
        <section className="mil-p-0-15" style={{ position: 'relative' }}>
            <div className="container">
                <div className="mil-section-title mil-mb-30">
                    <h2 className="mil-fs-36">Cleaning subscription</h2>
                    <div className="mil-dots"></div>
                    <b className="mil-fs-24">04</b>
                </div>
                <div className="mil-mb-f">
                    <span className="mil-fs-20">QleanMe&apos;s Cleaning Subscription is the perfect solution for anyone who wants a consistently clean home or office with minimal effort and cost. Enjoy the comfort of a spotless space on a regular schedule without the stress of booking each time. We handle everything — you save time, energy, and money. It&apos;s maximum cleanliness with minimum hassle.</span>
                </div>
                <div className="row" ref={rowRef} style={{ pointerEvents: 'none', userSelect: 'none', WebkitUserSelect: 'none', MozUserSelect: 'none', msUserSelect: 'none' }}>
                    <div className="col-md-6 col-lg-4 mil-mb-15">
                        <div className="mil-subscription-card mil-bg-m-4 mil-br-md" style={{ transform: 'none', transition: 'none' }}>
                            <div className="mil-card-head mil-bg-m-1">
                                <h4 className="mil-fs-24 mil-m-4">Basic Care</h4>
                            </div>
                            <div className="mil-card-body">
                                <div className="mil-m-1 mil-fs-20 mil-fw-600 mil-mb-15">from $ <span
                                    className="mil-fs-52">199</span> <span className="mil-fw-400 mil-fs-16">/month</span>
                                </div>
                                <p className="mil-mb-30">Once a week</p>

                                <div className="mil-dots mil-mb-30"></div>
                                <div className="col-sm-12">
                                    <ul className="mil-check-list mil-mb-40">
                                        <li>Dust all surfaces</li>
                                        <li>Mop floors</li>
                                        <li>Clean kitchen surfaces</li>
                                        <li>Disinfect bathroom and toilet</li>
                                        <li>Take out trash</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4 mil-mb-15">
                        <div className="mil-subscription-card mil-bg-m-4 mil-br-md" style={{ transform: 'none', transition: 'none' }}>
                            <div className="mil-card-head mil-bg-a-2">
                                <h4 className="mil-fs-24 mil-m-4">Essential Clean</h4>
                            </div>
                            <div className="mil-card-body">
                                <div className="mil-m-1 mil-fs-20 mil-fw-600 mil-mb-15">from $ <span
                                    className="mil-fs-52">399</span> <span className="mil-fw-400 mil-fs-16">/month</span>
                                </div>
                                <p className="mil-mb-30">4 times a month, 1 time a week</p>

                                <div className="mil-dots mil-mb-30"></div>
                                <div className="col-sm-12">
                                    <ul className="mil-check-list mil-mb-40">
                                        <li>Dust all surfaces</li>
                                        <li>Mop floors</li>
                                        <li>Clean kitchen surfaces</li>
                                        <li>Disinfect bathroom and toilet</li>
                                        <li>Take out trash</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-4 mil-mb-15">
                        <div className="mil-subscription-card mil-bg-m-4 mil-br-md" style={{ transform: 'none', transition: 'none' }}>
                            <div className="mil-card-head mil-bg-a-1">
                                <h4 className="mil-fs-24 mil-m-1">Premium Shine</h4>
                            </div>
                            <div className="mil-card-body">
                                <div className="mil-m-1 mil-fs-20 mil-fw-600 mil-mb-15">from $ <span
                                    className="mil-fs-52">599</span> <span className="mil-fw-400 mil-fs-16">/month</span>
                                </div>
                                <p className="mil-mb-30">4 times a month, 1 time a week</p>

                                <div className="mil-dots mil-mb-30"></div>
                                <div className="col-sm-12">
                                    <ul className="mil-check-list mil-mb-40">
                                        <li>Dust all surfaces</li>
                                        <li>Mop floors</li>
                                        <li>Clean kitchen surfaces</li>
                                        <li>Disinfect bathroom and toilet</li>
                                        <li>Take out trash</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div
                style={{
                    position: 'absolute',
                    ...overlayStyle,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '100vw',
                    backgroundColor: 'rgba(245, 245, 245, 0.5)',
                    backdropFilter: 'blur(7px)',
                    WebkitBackdropFilter: 'blur(7px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10,
                    pointerEvents: 'none'
                }}
            >
                <div style={{ textAlign: 'center', pointerEvents: 'auto' }}>
                    <h3 style={{ fontSize: '42px', fontWeight: 800, letterSpacing: '0.04em', marginBottom: '20px', color: '#333' }}>
                        Stay Tuned.<br className="mil-mobile-br" /> Coming soon.
                    </h3>
                    <Image
                        src="/img/addons/More.png"
                        alt="More"
                        width={150}
                        height={150}
                        style={{ display: 'block', margin: '0 auto' }}
                    />
                </div>
            </div>
        </section>
    )
}