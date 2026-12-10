'use client';

import { useState } from 'react';
import Image from 'next/image';
import { site } from '@/content/site';
import { formatPhoneInput } from '@/lib/order';
import Modal from './Modal';
import Icon from '@/components/icons/Icon';

interface DiscountPopupProps {
    isOpen: boolean;
    onClose: () => void;
}

type Status = { tone: 'error' | 'success'; text: string } | null;

export default function DiscountPopup({ isOpen, onClose }: DiscountPopupProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [website, setWebsite] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<Status>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus(null);
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    email,
                    phone,
                    website,
                    topic: `First-clean code (${site.firstCleanDiscountPercent}% off)`,
                    message: 'Please send me the first-clean discount code.',
                }),
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.error ?? 'That didn\'t go through. Please try again.');
            setStatus({ tone: 'success', text: 'Got it. We\'ll email your code within a few hours, usually sooner.' });
            setName('');
            setEmail('');
            setPhone('');
        } catch (error) {
            setStatus({ tone: 'error', text: error instanceof Error ? error.message : 'That didn\'t go through.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} labelledBy="discount-title" className="mil-discount-popup">
            <div className="mil-envelope-top">
                <div className="mil-discount-card">
                    <div className="mil-text-part mil-aic mil-bg-a-1">
                        <div className="mil-aic">
                            <div className="mil-dscnt-star mil-invert">
                                <Image src="/img/star.svg" alt="" width={120} height={120} />
                                <div className="mil-fs-40 mil-lh-100 mil-m-3 mil-fw-700">{site.firstCleanDiscountPercent}%</div>
                            </div>
                            <div>
                                <p className="mil-m-1 mil-mb-15">First time with us?</p>
                                <h2 id="discount-title" className="mil-fs-32 mil-mb-20">
                                    {site.firstCleanDiscountPercent}% off your first clean
                                </h2>
                                <p className="mil-m-1">One code per household.</p>
                            </div>
                        </div>
                    </div>
                    <div className="mil-dscnt-part">
                        <Image src="/img/discount-light.svg" alt="" width={120} height={120} />
                        <div className="mil-up-text mil-m-4">
                            <Image src="/img/logo.png" alt="" width={512} height={512} sizes="80px" style={{ width: '8rem', height: 'auto' }} />
                        </div>
                    </div>
                </div>
=======
            <div className="mil-envelope-body mil-tac mil-br-lg">
                <p className="mil-fs-24 mil-mb-40 mil-lh-140">Tell us where to send it and we&apos;ll email you the code. It takes about ten seconds.</p>
                <form onSubmit={handleSubmit} noValidate={false}>
                    <div className="q-honeypot" aria-hidden="true">
                        <label htmlFor="discount-website">Website</label>
                        <input id="discount-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                    </div>
                    <div className="row">
                        <div className="col-sm-6 mil-mb-15">
                            <div className="mil-input-frame">
                                <label htmlFor="discount-name" className="q-sr-only">Name</label>
                                <input id="discount-name" type="text" placeholder="Name" className="mil-br-md mil-bg-m-3" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} />
                                <Icon name="user" className="mil-a-2" />
                            </div>
                        </div>
                        <div className="col-sm-6 mil-mb-15">
                            <div className="mil-input-frame">
                                <label htmlFor="discount-email" className="q-sr-only">Email</label>
                                <input id="discount-email" type="email" placeholder="Email" className="mil-br-md mil-bg-m-3" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                <Icon name="at" className="mil-a-2" />
                            </div>
                        </div>
                        <div className="col-12 mil-mb-15">
                            <div className="mil-input-frame">
                                <label htmlFor="discount-phone" className="q-sr-only">Phone</label>
                                <input id="discount-phone" type="tel" inputMode="tel" placeholder="Phone, e.g. (604) 555-0123" className="mil-br-md mil-bg-m-3" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(formatPhoneInput(e.target.value))} required />
                                <Icon name="phone" className="mil-a-2" />
                            </div>
                        </div>
                        <div className="col-12 q-form-row">
                            <p className="mil-fs-14 mil-m-2 mil-tal">
                                We only use this to send your code and help with your booking. <a href="/privacy" className="mil-a-2">Privacy policy</a>
                            </p>
                            <button className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105" type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Sending...' : 'Send my code'}
                                <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                            </button>
                        </div>
                    </div>
                    <p className="q-form-status" role="status" data-tone={status?.tone}>
                        {status?.text}
                    </p>
                </form>
>>>>>>> Stashed changes
            </div>

            <div className="mil-envelope-body mil-tac mil-br-lg">
                <p className="mil-fs-24 mil-mb-40 mil-lh-140">Leave your details and we&apos;ll email you a code to use when you book.</p>
                <form onSubmit={handleSubmit} noValidate={false}>
                    <div className="q-honeypot" aria-hidden="true">
                        <label htmlFor="discount-website">Website</label>
                        <input id="discount-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                    </div>
                    <div className="row">
                        <div className="col-sm-6 mil-mb-15">
                            <div className="mil-input-frame">
                                <label htmlFor="discount-name" className="q-sr-only">Name</label>
                                <input id="discount-name" type="text" placeholder="Name" className="mil-br-md mil-bg-m-3" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} />
                                <Icon name="user" className="mil-a-2" />
                            </div>
                        </div>
                        <div className="col-sm-6 mil-mb-15">
                            <div className="mil-input-frame">
                                <label htmlFor="discount-email" className="q-sr-only">Email</label>
                                <input id="discount-email" type="email" placeholder="Email" className="mil-br-md mil-bg-m-3" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                <Icon name="at" className="mil-a-2" />
                            </div>
                        </div>
                        <div className="col-12 mil-mb-15">
                            <div className="mil-input-frame">
                                <label htmlFor="discount-phone" className="q-sr-only">Phone</label>
                                <input id="discount-phone" type="tel" inputMode="tel" placeholder="Phone, e.g. (604) 555-0123" className="mil-br-md mil-bg-m-3" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(formatPhoneInput(e.target.value))} required />
                                <Icon name="phone" className="mil-a-2" />
                            </div>
                        </div>
                        <div className="col-12 q-form-row">
                            <p className="mil-fs-14 mil-m-2 mil-tal">
                                We only use this to send the code and help with your booking. <a href="/privacy" className="mil-a-2">Privacy</a>
                            </p>
                            <button className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105" type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Sending...' : 'Send me the code'}
                                <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                            </button>
                        </div>
                    </div>
                    <p className="q-form-status" role="status" data-tone={status?.tone}>
                        {status?.text}
                    </p>
                </form>
            </div>
        </Modal>
    );
}
