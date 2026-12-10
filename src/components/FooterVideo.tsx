'use client';

import { useEffect, useRef } from 'react';

/** Desktop-only background loop; phones and data-saver users get the still poster. */
export default function FooterVideo() {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        const wantsMotion =
            window.matchMedia('(min-width: 993px)').matches &&
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
            !connection?.saveData;
        if (!wantsMotion) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) {
                    video.pause();
                    return;
                }
                if (!video.src) {
                    video.src = '/img/footer.mp4';
                }
                video.play().catch(() => {});
            },
            { rootMargin: '200px' }
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <video
            ref={ref}
            className="mil-footer-bg"
            poster="/img/footer-poster.jpg"
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
        />
    );
}
