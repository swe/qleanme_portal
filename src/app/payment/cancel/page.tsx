'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function PaymentCancelPage() {
    const [isAnimated, setIsAnimated] = useState(false);

    useEffect(() => {
        // Скрываем кнопки чата на странице оплаты
        document.body.classList.add('mil-payment-page-active');
        setTimeout(() => setIsAnimated(true), 100);

        return () => {
            document.body.classList.remove('mil-payment-page-active');
        };
    }, []);

    return (
        <div className="mil-payment-page">
            <div className="mil-payment-container">
                <div className={`mil-payment-content ${isAnimated ? 'mil-animated' : ''}`}>
                    <div className="mil-payment-icon-wrapper mil-cancel">
                        <div className="mil-payment-icon-circle">
                            <i className="fa-solid fa-circle-xmark"></i>
                        </div>
                        <div className="mil-payment-icon-bg"></div>
                    </div>
                    <h1 className="mil-fs-48 mil-fw-700 mil-m-1 mil-mb-15">Payment Cancelled</h1>
                    <p className="mil-fs-20 mil-m-2 mil-mb-15 mil-opacity-7">
                        Your payment was cancelled. No charges were made to your account.
                    </p>
                    <p className="mil-fs-18 mil-m-2 mil-mb-40 mil-opacity-6">
                        If you have any questions or need assistance, please contact our support team.
                    </p>
                    <div className="mil-payment-buttons">
                        <Link 
                            href="/"
                            className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105 mil-hover-scale"
                        >
                            Return to Home
                            <i className="far fa-solid fa-arrow-right mil-bg-m-1 mil-a-1"></i>
                        </Link>
                        <Link 
                            href="/contact"
                            className="mil-btn mil-bg-m-4 mil-icon-btn mil-br-xl mil-hover-bri-105 mil-hover-scale"
                        >
                            Contact Support
                            <i className="far fa-solid fa-envelope mil-bg-m-1 mil-a-1"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

