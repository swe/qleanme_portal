"use client"

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function Footer() {
    const [isClient, setIsClient] = useState(false);
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!email || !email.trim()) {
            setErrorMessage('Please enter your email');
            setSubmitStatus('error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setErrorMessage('Please enter a valid email address');
            setSubmitStatus('error');
            return;
        }

        setIsSubmitting(true);
        setErrorMessage('');
        setSubmitStatus('idle');

        try {
            const response = await fetch('/api/telegram/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: email.trim() }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to subscribe');
            }

            setSubmitStatus('success');
            setEmail('');
            
            setTimeout(() => {
                setSubmitStatus('idle');
            }, 3000);
        } catch (error) {
            setSubmitStatus('error');
            setErrorMessage(error instanceof Error ? error.message : 'Failed to subscribe. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <footer>
            <div className="mil-footer-bg">
                <video className="mil-footer-bg mil-scale-img" data-value-1="1" data-value-2="1.3" autoPlay={true}
                       loop muted
                       playsInline preload="auto">
                    <source src="/img/footer.mp4" type="video/mp4" />
                </video>
            </div>
            <div className="mil-footer-content">
                <div className="container">
                    <div className="row mil-p-f-60">
                        <div className="col-lg-7 col-md-6 col-sm-12 mil-mb-60">
                            <div className="row">
                                <div className="col-8 col-md-6">
                                    <Link href="/" className="mil-mb-30">
                                        <Image 
                                            src="/img/QleanLogo.png" 
                                            alt="QleanMe Logo" 
                                            width={120} 
                                            height={120}
                                        />
                                    </Link>
                                    <p className="mil-mb-30 mil-fs-18">Subscribe our newsletter</p>
                                    {isClient ? (
                                        <form className="mil-subscribe" onSubmit={handleSubscribe}>
                                            <input 
                                                type="email" 
                                                className="mil-bg-m-1 mil-br-xl" 
                                                placeholder="Your email"
                                                id="subscribe" 
                                                name="subscribe"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                disabled={isSubmitting}
                                                required
                                            />
                                            <button 
                                                type="submit" 
                                                className="mil-bg-a-1"
                                                disabled={isSubmitting}
                                            >
                                                {isSubmitting ? (
                                                    <i className="fa-solid fa-spinner fa-spin"></i>
                                                ) : submitStatus === 'success' ? (
                                                    <i className="fa-solid fa-check"></i>
                                                ) : (
                                                    <i className="fa-solid fa-arrow-right"></i>
                                                )}
                                            </button>
                                        </form>
                                    ) : (
                                        <div className="mil-subscribe">
                                            <div className="mil-bg-m-1 mil-br-xl mil-subscribe-placeholder"></div>
                                            <div className="mil-bg-a-1 mil-subscribe-button-placeholder"></div>
                                        </div>
                                    )}
                                    {submitStatus === 'error' && errorMessage && (
                                        <p className="mil-fs-14 mil-mt-10" style={{ color: '#ff4444' }}>
                                            {errorMessage}
                                        </p>
                                    )}
                                    {submitStatus === 'success' && (
                                        <p className="mil-fs-14 mil-mt-10" style={{ color: '#4caf50' }}>
                                            Thank you for subscribing!
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5 col-md-6 col-sm-12 mil-mb-60">
                            <div className="row">
                                <div className="col-6">
                                    <ul>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20">
                                            <Link href="/">Home</Link>
                                        </li>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20">
                                            <Link href="/about">About</Link>
                                        </li>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20">
                                            <Link href="/contact">Contact</Link>
                                        </li>
                                    </ul>
                                </div>
                                <div className="col-6">
                                    <ul>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20">
                                            <Link href="/regular">Basic Cleaning</Link>
                                        </li>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20">
                                            <Link href="/deep">Deep Cleaning</Link>
                                        </li>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20">
                                            <Link href="/moving">Move In/Out Cleaning</Link>
                                        </li>
                                        <li className="mil-up-text mil-mb-20">
                                            Cleaning Subscription <sup className="mil-a-1">SOON</sup>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mil-dots"></div>
                    <div className="row mil-p-f-60 mil-sm-column-r">
                        <div className="col-lg-7 col-md-6 col-sm-12 mil-column mil-jcb mil-mb-60">
                            <ul className="mil-aic mil-mb-30">
                                <li className="mil-mr-20 mil-fs-20 mil-m-3">
                                    <Link href="mailto:info@qleanme.com" target="_blank" className="mil-hover-a-1">
                                        <i className="fa-solid fa-envelope"></i>
                                    </Link>
                                </li>
                                <li className="mil-mr-20 mil-fs-20 mil-m-3">
                                    <Link href="https://facebook.com/qleanme" target="_blank" className="mil-hover-a-1">
                                        <i className="fa-brands fa-facebook"></i>
                                    </Link>
                                </li>
                                <li className="mil-mr-20 mil-fs-20 mil-m-3">
                                    <Link href="https://instagram.com/qleanme" target="_blank" className="mil-hover-a-1">
                                        <i className="fa-brands fa-instagram"></i>
                                    </Link>
                                </li>
                                <li className="mil-fs-20 mil-m-3">
                                    <Link href="https://tiktok.com/@qleanme" target="_blank" className="mil-hover-a-1">
                                        <i className="fa-brands fa-tiktok"></i>
                                    </Link>
                                </li>
                            </ul>
                            <ul className="mil-aic">
                                <li className="mil-hover-m-4 mil-mr-20">
                                    <Link href="/privacy">Privacy Policy</Link>
                                </li>
                                <li className="mil-hover-m-4 mil-mr-20">
                                    <Link href="/terms">Terms and conditions</Link>
                                </li>
                                <li className="mil-hover-m-4 mil-mr-20">
                                    <Link href="/cookies">Cookies Policy</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg-5 col-md-6 col-sm-12 mil-mb-60">
                            <div className="row mil-jcb">
                                <div className="col-6">
                                </div>
                                <div className="col-6">
                                    <h5 className="mil-fs-22 mil-fw-600 mil-m-3 mil-mb-20">Head Office</h5>
                                    <p className="mil-mb-20">6060 Silver Drive, <br/>Burnaby, BC V5H 0H5</p>
                                    {/* Phone number commented out */}
                                    {/* <p className="mil-up-text mil-a-1">+1 (888) 123-45678</p> */}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mil-dots"></div>
                    <div className="mil-footer-bottom mil-aic mil-jcb">
                        <p>© Copyright 2025 - QleanMe Cleaning Technologies Inc. - All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}