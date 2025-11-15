'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function PaymentSuccessContent() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get('session_id');
    const [isLoading, setIsLoading] = useState(true);
    const [isAnimated, setIsAnimated] = useState(false);

    useEffect(() => {
        // Скрываем кнопки чата на странице оплаты
        document.body.classList.add('mil-payment-page-active');
        
        // Здесь можно проверить статус платежа через API
        if (sessionId) {
            console.log('Payment successful. Session ID:', sessionId);
            setTimeout(() => {
                setIsLoading(false);
                setTimeout(() => setIsAnimated(true), 100);
            }, 1000);
        } else {
            setIsLoading(false);
            setTimeout(() => setIsAnimated(true), 100);
        }

        return () => {
            document.body.classList.remove('mil-payment-page-active');
        };
    }, [sessionId]);

    return (
        <div className="mil-payment-page">
            <div className="mil-payment-container">
                {isLoading ? (
                    <div className="mil-payment-loading">
                        <div className="mil-payment-spinner">
                            <i className="fa-solid fa-spinner fa-spin"></i>
                        </div>
                        <h2 className="mil-fs-32 mil-fw-600 mil-m-1">Processing...</h2>
                    </div>
                ) : (
                    <div className={`mil-payment-content ${isAnimated ? 'mil-animated' : ''}`}>
                        <div className="mil-payment-icon-wrapper mil-success">
                            <div className="mil-payment-icon-circle">
                                <i className="fa-solid fa-circle-check"></i>
                            </div>
                            <div className="mil-payment-icon-bg"></div>
                        </div>
                        <h1 className="mil-fs-48 mil-fw-700 mil-m-1 mil-mb-15">Payment Successful!</h1>
                        <p className="mil-fs-20 mil-m-2 mil-mb-30 mil-opacity-7">
                            Thank you for your order. We&apos;ve received your payment and will process your cleaning service request shortly.
                        </p>
                        {sessionId && (
                            <div className="mil-payment-order-id mil-mb-40">
                                <span className="mil-fs-14 mil-m-2 mil-opacity-6">Order ID:</span>
                                <code className="mil-fs-16 mil-fw-600 mil-m-1">{sessionId}</code>
                            </div>
                        )}
                        <Link 
                            href="/"
                            className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105 mil-hover-scale"
                        >
                            Return to Home
                            <i className="far fa-solid fa-arrow-right mil-bg-m-1 mil-a-1"></i>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function PaymentSuccessPage() {
    return (
        <Suspense fallback={
            <div className="mil-payment-page">
                <div className="mil-payment-container">
                    <div className="mil-payment-loading">
                        <div className="mil-payment-spinner">
                            <i className="fa-solid fa-spinner fa-spin"></i>
                        </div>
                        <h2 className="mil-fs-32 mil-fw-600 mil-m-1">Loading...</h2>
                    </div>
                </div>
            </div>
        }>
            <PaymentSuccessContent />
        </Suspense>
    );
}

