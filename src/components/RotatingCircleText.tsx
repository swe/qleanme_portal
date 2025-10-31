'use client';

import { useEffect, useRef } from 'react';

export default function RotatingCircleText() {
    const circleTextRef = useRef<HTMLDivElement>(null);
    const lastScrollY = useRef(0);
    const rotationAngle = useRef(0);
    const rafId = useRef<number | null>(null);

    useEffect(() => {
        // Инициализируем начальную позицию скролла
        lastScrollY.current = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;

        const updateRotation = () => {
            if (circleTextRef.current) {
                // Применяем ограничение угла перед установкой transform
                const maxAngle = 180;
                const minAngle = -180;
                
                let angle = rotationAngle.current;
                if (angle > maxAngle) {
                    angle = maxAngle;
                } else if (angle < minAngle) {
                    angle = minAngle;
                }
                
                circleTextRef.current.style.setProperty('transform', `rotate(${angle}deg)`, 'important');
            }
            rafId.current = null;
        };

        const handleScroll = () => {
            const currentScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
            const scrollDifference = currentScrollY - lastScrollY.current;
            
            if (circleTextRef.current && Math.abs(scrollDifference) > 0.1) {
                // При прокрутке вниз - против часовой (увеличиваем угол)
                // При прокрутке вверх - по часовой (уменьшаем угол)
                rotationAngle.current += scrollDifference * 0.5;
                
                // Используем requestAnimationFrame для плавной анимации
                if (rafId.current === null) {
                    rafId.current = requestAnimationFrame(updateRotation);
                }
            }
            
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (rafId.current !== null) {
                cancelAnimationFrame(rafId.current);
            }
        };
    }, []);

    return (
        <div 
            ref={circleTextRef}
            className="mil-circle-text mil-accent-inside"
            style={{ 
                transition: 'transform 0.15s ease-out',
                transformOrigin: 'center center'
            }}
        >
            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 300 300" enableBackground="new 0 0 300 300" xmlSpace="preserve">
                <defs>
                    <path id="circlePath" d="M 150, 150 m -60, 0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0 " />
                </defs>
                <circle cx="150" cy="100" r="75" fill="none" />
                <g>
                    <use xlinkHref="#circlePath" fill="none" />
                    <text className="mil-link mil-dark" style={{ letterSpacing: '.75rem' }}>
                        <textPath xlinkHref="#circlePath">Scroll down - Scroll down - </textPath>
                    </text>
                </g>
            </svg>
        </div>
    );
}

