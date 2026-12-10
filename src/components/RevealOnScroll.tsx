'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Fades `.mil-up` blocks in as they scroll into view. Content is visible by
 * default; it's only hidden once this has run, and never with reduced motion.
 */
export default function RevealOnScroll() {
    const pathname = usePathname();

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (!('IntersectionObserver' in window)) return;

        const root = document.documentElement;
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('q-in');
                        observer.unobserve(entry.target);
                    }
                }
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
        );

        const elements = document.querySelectorAll<HTMLElement>('.mil-up:not(.q-in)');
        const fold = window.innerHeight;
        elements.forEach((el) => {
            if (el.getBoundingClientRect().top < fold) {
                el.classList.add('q-in');
            } else {
                observer.observe(el);
            }
        });
        root.classList.add('q-js');

        return () => observer.disconnect();
    }, [pathname]);

    return null;
}
