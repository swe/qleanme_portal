'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';
import TawkChat from './TawkChat';
import Icon from '@/components/icons/Icon';

export default function RightButtons() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [atBottom, setAtBottom] = useState(false);
    const [overBooking, setOverBooking] = useState(false);
    const [chatOpen, setChatOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const top = window.scrollY;
            setScrolled(top >= 200);
            setAtBottom(top + window.innerHeight >= document.documentElement.scrollHeight - 100);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const booking = document.getElementById('booking');
        if (!booking) return;
        const observer = new IntersectionObserver(([entry]) => {
            setOverBooking(entry.isIntersecting);
            if (entry.isIntersecting && window.matchMedia('(max-width: 992px)').matches) setChatOpen(false);
        });
        observer.observe(booking);
        return () => observer.disconnect();
    }, [pathname]);

    useEffect(() => {
        if (!chatOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setChatOpen(false);
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [chatOpen]);

    if (pathname.startsWith('/payment')) return null;

    const frameClass = [
        'mil-right-buttons-frame',
        atBottom && 'mil-on-bottom',
        overBooking && 'q-over-booking',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={frameClass}>
            {site.chatUrl && <TawkChat chatUrl={site.chatUrl} isOpen={chatOpen} />}
            <div className="mil-right-buttons">
                <button
                    type="button"
                    className={`mil-side-btn mil-back-to-top mil-hover-bri-120 ${scrolled ? 'mil-active' : ''}`}
                    aria-label="Back to top"
                    tabIndex={scrolled ? 0 : -1}
                    onClick={() => window.scrollTo({ top: 0 })}
                >
                    <Icon name="arrow-up" />
                </button>
                {site.chatUrl && (
                    <button
                        type="button"
                        className={`mil-side-btn mil-support-btn mil-hover-bri-120 mil-active ${chatOpen ? 'mil-chat-open' : ''}`}
                        aria-label={chatOpen ? 'Close chat' : 'Chat with us'}
                        aria-expanded={chatOpen}
                        onClick={() => setChatOpen((open) => !open)}
                    />
                )}
            </div>
        </div>
    );
}
