'use client';

import { useEffect, useRef } from 'react';

interface BeforeAfterSliderProps {
    beforeImage: string;
    afterImage: string;
    beforeAlt?: string;
    afterAlt?: string;
}

export default function BeforeAfterSlider({ 
    beforeImage, 
    afterImage, 
    beforeAlt = 'Before', 
    afterAlt = 'After' 
}: BeforeAfterSliderProps) {
    const subjectRef = useRef<HTMLDivElement>(null);
    const scraperRef = useRef<HTMLDivElement>(null);
    const afterRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        const subject = subjectRef.current;
        const scraper = scraperRef.current;
        const after = afterRef.current;

        if (!subject || !scraper || !after) return;

        let distance = 0;
        let px = 0;
        let isDragging = false;

        const recalculateDistance = () => {
            distance = (window.innerWidth - subject.clientWidth) / 2;
        };

        const dragScraper = (event: MouseEvent | TouchEvent) => {
            if (!isDragging && event.type !== 'mousedown' && event.type !== 'touchstart') {
                return;
            }

            let clientX = 0;
            if (event instanceof MouseEvent) {
                clientX = event.clientX;
            } else if (event.touches && event.touches.length > 0) {
                clientX = event.touches[0].clientX;
            }

            const rect = subject.getBoundingClientRect();
            px = clientX - rect.left;

            if (px < 0) {
                px = 0;
            }
            
            const maxPx = subject.clientWidth;
            if (px > maxPx) {
                px = maxPx;
            }

            if (scraper && after) {
                scraper.style.transform = `translate(${px}px, 0)`;
                after.style.transform = `translate(-${px}px, 0)`;
            }
        };

        const handleMouseDown = (e: MouseEvent) => {
            e.preventDefault();
            isDragging = true;
            dragScraper(e);
            document.addEventListener('mousemove', dragScraper);
            document.addEventListener('mouseup', handleMouseUp);
        };

        const handleMouseUp = () => {
            isDragging = false;
            document.removeEventListener('mousemove', dragScraper);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        const handleTouchStart = (e: TouchEvent) => {
            e.preventDefault();
            isDragging = true;
            dragScraper(e);
            document.addEventListener('touchmove', dragScraper, { passive: false });
            document.addEventListener('touchend', handleTouchEnd);
        };

        const handleTouchEnd = () => {
            isDragging = false;
            document.removeEventListener('touchmove', dragScraper);
            document.removeEventListener('touchend', handleTouchEnd);
        };

        // Initialize distance
        recalculateDistance();

        // Set initial position to center (50% of container width)
        // Override CSS percentage with pixel value for precise control
        const setInitialPosition = () => {
            if (scraper && after && subject) {
                const containerWidth = subject.clientWidth;
                if (containerWidth > 0) {
                    const initialPx = containerWidth / 2;
                    scraper.style.transform = `translate(${initialPx}px, 0)`;
                    after.style.transform = `translate(-${initialPx}px, 0)`;
                }
            }
        };

        // Set initial position - try multiple times to ensure images are loaded
        const trySetInitial = () => {
            if (subject && subject.clientWidth > 0) {
                setInitialPosition();
            } else {
                setTimeout(trySetInitial, 50);
            }
        };

        // Start trying to set initial position
        trySetInitial();
        
        // Also try on window load
        if (document.readyState === 'complete') {
            trySetInitial();
        } else {
            window.addEventListener('load', trySetInitial);
        }

        // Mouse events
        subject.addEventListener('mousedown', handleMouseDown as EventListener);

        // Touch events
        subject.addEventListener('touchstart', handleTouchStart as EventListener, { passive: false });

        // Window resize
        window.addEventListener('resize', recalculateDistance);

        return () => {
            subject.removeEventListener('mousedown', handleMouseDown as EventListener);
            subject.removeEventListener('touchstart', handleTouchStart as EventListener);
            document.removeEventListener('mousemove', dragScraper);
            document.removeEventListener('mouseup', handleMouseUp);
            document.removeEventListener('touchmove', dragScraper);
            document.removeEventListener('touchend', handleTouchEnd);
            window.removeEventListener('resize', recalculateDistance);
            window.removeEventListener('load', trySetInitial);
        };
    }, []);

    return (
        <div className="mil-before-and-after mil-up" ref={subjectRef}>
            <img 
                className="mil-subject-before" 
                src={beforeImage} 
                alt={beforeAlt}
            />
            <div className="mil-subject-scraper" ref={scraperRef}>
                <img 
                    className="mil-subject-after" 
                    src={afterImage} 
                    alt={afterAlt}
                    ref={afterRef}
                />
            </div>
        </div>
    );
}

