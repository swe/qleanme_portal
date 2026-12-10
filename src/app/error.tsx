'use client';

import { useEffect } from 'react';
import { site } from '@/content/site';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main id="main" className="mil-payment-page">
            <div className="mil-payment-container">
                <div className="mil-payment-content mil-animated">
                    <h1 className="mil-fs-48 mil-fw-700 mil-m-1 mil-mb-15">Well, that&apos;s a mess.</h1>
                    <p className="mil-fs-20 mil-m-2 mil-mb-40">
                        Something went wrong. Please try again. If it keeps happening, call{' '}
                        <a href={site.phone.href} className="mil-a-2">{site.phone.display}</a> and we&apos;ll book you in by
                        phone.
                    </p>
                    <button type="button" onClick={reset} className="mil-btn mil-bg-a-1 mil-br-xl mil-hover-bri-105">
                        Try again
                    </button>
                </div>
            </div>
        </main>
    );
}
