'use client';

import { useState, useEffect } from 'react';

<<<<<<< Updated upstream
const REVIEW_PHOTOS = [
    '/img/reviews/anna.png',
    '/img/reviews/david.png',
    '/img/reviews/james.png',
    '/img/reviews/lisa.png',
    '/img/reviews/maria.png',
    '/img/reviews/robert.png',
    '/img/reviews/sarah.png',
];
=======
const DISCOUNT_DISMISSED_KEY = 'cleaningus:discount-dismissed';
const DISCOUNT_DELAY_MS = 15_000;
>>>>>>> Stashed changes

interface HeroProps {
    onDiscountCardClick?: () => void;
}

<<<<<<< Updated upstream
export default function Hero({ onDiscountCardClick }: HeroProps) {
    const cities = ['Coquitlam', 'Burnaby', 'Vancouver', 'Surrey', 'Richmond', 'Port Moody'];
    const [currentCityIndex, setCurrentCityIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [randomPhotos, setRandomPhotos] = useState<string[]>([]);
=======
function Star({ position }: { position: 'start' | 'end' }) {
    return (
        <svg width="89" height="89" viewBox="0 0 89 89" fill="none" xmlns="http://www.w3.org/2000/svg" className={`mil-text-star mil-sm-hidden q-star-${position}`} aria-hidden="true">
            <rect x="42.1406" y="13.0017" width="3.46874" height="62.7841" fill="#F6D62D" />
            <rect x="13.0078" y="45.2607" width="3.46874" height="62.7841" transform="rotate(-90 13.0078 45.2607)" fill="#F6D62D" />
            <rect x="21.5859" y="22.8096" width="3.46874" height="62.7841" transform="rotate(-45 21.5859 22.8096)" fill="#F6D62D" />
            <rect x="22.8125" y="67.2046" width="3.46874" height="62.7841" transform="rotate(-135 22.8125 67.2046)" fill="#F6D62D" />
        </svg>
    );
}

export default function Hero() {
    const [isDiscountOpen, setIsDiscountOpen] = useState(false);
>>>>>>> Stashed changes

    // Выбираем 4 случайные фотографии из доступных только на клиенте
    useEffect(() => {
        const shuffled = [...REVIEW_PHOTOS].sort(() => Math.random() - 0.5);
        setRandomPhotos(shuffled.slice(0, 4));
    }, []);

<<<<<<< Updated upstream
    useEffect(() => {
        const cycle = () => {
            // Используем requestAnimationFrame для гарантии применения стилей перед анимацией
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    // Скрываем текущий город с затуханием
                    setIsVisible(false);
                    
                    // Через 400мс (время затухания) меняем город и показываем новый
                    setTimeout(() => {
                        setCurrentCityIndex((prevIndex) => (prevIndex + 1) % cities.length);
                        // Используем requestAnimationFrame для плавного появления
                        requestAnimationFrame(() => {
                            requestAnimationFrame(() => {
                                setIsVisible(true);
                            });
                        });
                    }, 400);
                });
            });
        };

        const interval = setInterval(cycle, 2500); // Полный цикл каждые 2.5 секунды

        return () => clearInterval(interval);
    }, [cities.length]);
=======
    const closeDiscount = () => {
        setIsDiscountOpen(false);
        try {
            localStorage.setItem(DISCOUNT_DISMISSED_KEY, '1');
        } catch {
            /* private mode: the popup may show again next visit */
        }
    };
>>>>>>> Stashed changes

    return (
        <section className="mil-hero-5 mil-relative" id="top">
            <div className="mil-bg-img">
                <img src="/img/hero-bg.jpg" alt="background" className="mil-scale-img-top" data-value-1="1"
                     data-value-2="1.3"/>
            </div>
            <div className="mil-main-title mil-jcc mil-ais mil-column">
                <div className="container mil-column mil-jcb mil-h-100">
                    <div className="row mil-jcc mil-h-100 mil-aic">
<<<<<<< Updated upstream
                        <div className="col-lg-10 mil-column mil-aic mil-mb-f mil-scale-img-top" data-value-1="1"
                             data-value-2=".85">
                            <div className="mil-word-frame">
                                <svg width="89" height="89" viewBox="0 0 89 89" fill="none"
                                     xmlns="http://www.w3.org/2000/svg" className="mil-text-star mil-sm-hidden">
                                    <rect x="42.1406" y="13.0017" width="3.46874" height="62.7841" fill="#F6D62D"/>
                                    <rect x="13.0078" y="45.2607" width="3.46874" height="62.7841"
                                          transform="rotate(-90 13.0078 45.2607)" fill="#F6D62D"/>
                                    <rect x="21.5859" y="22.8096" width="3.46874" height="62.7841"
                                          transform="rotate(-45 21.5859 22.8096)" fill="#F6D62D"/>
                                    <rect x="22.8125" y="67.2046" width="3.46874" height="62.7841"
                                          transform="rotate(-135 22.8125 67.2046)" fill="#F6D62D"/>
                                </svg>
                                <h1 className="mil-fs-100 mil-sm-fs-52 mil-lh-110 mil-m-3">Comprehensive</h1>
                            </div>
                            <div className="mil-word-frame">
                                <h1 className="mil-fs-100 mil-sm-fs-52 mil-lh-110 mil-m-3">& Professional <img
                                    src="img/hero-img.jpg" alt="image"
                                    className="mil-text-image mil-long mil-sm-hidden"/></h1>
                            </div>
                            <div className="mil-word-frame mil-mb-40">
                                <h1 className="mil-fs-100 mil-sm-fs-52 mil-lh-110 mil-m-3">
                                    Home Cleaning in <span 
                                        key={currentCityIndex}
                                        className={`mil-city-text ${isVisible ? 'mil-visible' : 'mil-hidden'}`}
                                    >
                                        {cities[currentCityIndex]}
                                    </span>
                                </h1>
                                <svg width="89" height="89" viewBox="0 0 89 89" fill="none"
                                     xmlns="http://www.w3.org/2000/svg" className="mil-text-star mil-sm-hidden">
                                    <rect x="42.1406" y="13.0017" width="3.46874" height="62.7841" fill="#F6D62D"/>
                                    <rect x="13.0078" y="45.2607" width="3.46874" height="62.7841"
                                          transform="rotate(-90 13.0078 45.2607)" fill="#F6D62D"/>
                                    <rect x="21.5859" y="22.8096" width="3.46874" height="62.7841"
                                          transform="rotate(-45 21.5859 22.8096)" fill="#F6D62D"/>
                                    <rect x="22.8125" y="67.2046" width="3.46874" height="62.7841"
                                          transform="rotate(-135 22.8125 67.2046)" fill="#F6D62D"/>
                                </svg>
=======
                        <div className="col-lg-10 mil-column mil-aic mil-mb-f">
                            <h1 className="q-home-title">
                                <span className="mil-word-frame">
                                    <Star position="start" />
                                    <span className="mil-fs-100 mil-sm-fs-52 mil-lh-110 mil-m-3">Life&apos;s dirty.</span>
                                </span>
                                <span className="mil-word-frame mil-mb-30">
                                    <span className="mil-fs-100 mil-sm-fs-52 mil-lh-110 mil-m-3">
                                        We{' '}
                                        <Image
                                            src="/img/hero-img.jpg"
                                            alt=""
                                            width={240}
                                            height={93}
                                            priority
                                            className="mil-text-image mil-long mil-sm-hidden"
                                        />{' '}
                                        get it.
                                    </span>
                                    <Star position="end" />
                                </span>
                            </h1>
                            <p className="q-home-sub mil-m-3">Less cleaning. More living.</p>
                            <p className="mil-fs-22 mil-lh-160 mil-m-3 mil-tac q-home-intro">
                                Go out. Stay in. Sleep until noon. Do whatever makes you happy. We&apos;ll take care of
                                the mess.
                                <br />
                                <span className="q-home-intro-line">
                                    Professional home cleaning in Metro Vancouver, booked online in minutes.
                                </span>
                            </p>
                            <div className="q-hero-actions">
                                <Link href="#booking" className="mil-btn mil-lg mil-bg-a-1 mil-br-xl mil-hover-bri-105 mil-icon-btn">
                                    <span>Book a clean</span>
                                    <Icon name="arrow-down" className="mil-bg-m-1 mil-a-1" />
                                </Link>
                                <Link href="#booking" className="mil-btn mil-lg mil-bg-m-4 mil-br-xl mil-hover-bri-105 q-btn-ghost">
                                    <span>Get a price</span>
                                </Link>
>>>>>>> Stashed changes
                            </div>
                            <p className="q-hero-micro mil-m-3">No phone calls. No awkward quotes. Just a clean home.</p>
                        </div>
                    </div>
                    <div className="mil-hero-cards-frame">
                        <div className="row">
                            <div className="col-lg-7 col-xxl-4 mil-mb-15">
                                <div className="mil-hero-users-card mil-bg-a-2 mil-br-md">
<<<<<<< Updated upstream
                                    <div className="mil-aic mil-mb-30">
                                        <ul className="mil-users-inline">
                                            {randomPhotos.map((photo, index) => (
                                                <li key={index}>
                                                    <img src={photo} alt="Customer" />
                                                </li>
                                            ))}
                                        </ul>
                                        <span className="mil-fs-32 mil-fw-700 mil-m-4 mil-ml-30">117+</span>
                                    </div>
                                    <p className="mil-fs-18 mil-m-4 mil-mr-15 mil-sm-mr-0">More than 117+ customers
                                        have already appreciated all our advantages. Try it for yourself!</p>
=======
                                    <p className="mil-fs-32 mil-fw-700 mil-m-4 mil-mb-20">
                                        From {formatCad(startingPrice('regular'), { decimals: false })}
                                    </p>
                                    <p className="mil-fs-18 mil-m-4">
                                        Supplies and tax are included. The calculator shows your exact price before
                                        you pay.
                                    </p>
>>>>>>> Stashed changes
                                </div>
                            </div>
                            <div className="col-lg-5 col-xxl-3 mil-mb-15">
                                <div 
                                    className="mil-hero-reviews-card mil-bg-m-1 mil-br-md"
                                    onClick={() => {
                                        const reviewsSection = document.getElementById('reviews');
                                        if (reviewsSection) {
                                            const offset = 100; // Отступ сверху
                                            const elementPosition = reviewsSection.offsetTop;
                                            const offsetPosition = elementPosition - offset;
                                            
                                            window.scrollTo({
                                                top: offsetPosition,
                                                behavior: 'smooth'
                                            });
                                        }
                                    }}
                                >
<<<<<<< Updated upstream
                                    <h3 className="mil-fs-32 mil-mb-30 mil-m-4">Clean spaces, <br/>happy faces</h3>
                                    <a 
                                        href="#reviews" 
                                        className="mil-link mil-m-4"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            const reviewsSection = document.getElementById('reviews');
                                            if (reviewsSection) {
                                                const offset = 100; // Отступ сверху
                                                const elementPosition = reviewsSection.offsetTop;
                                                const offsetPosition = elementPosition - offset;
                                                
                                                window.scrollTo({
                                                    top: offsetPosition,
                                                    behavior: 'smooth'
                                                });
                                            }
                                        }}
                                    >
                                        read reviews<i className="fa-solid fa-arrow-right mil-bg-a-1 mil-m-1"></i>
                                    </a>
                                </div>
                            </div>
                            <div className="col-lg-12 col-xxl-5 mil-mb-15">
                                <div 
                                    className="mil-discount-card mil-hover-move mil-call-popup"
                                    onClick={onDiscountCardClick}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div className="mil-text-part mil-aic mil-bg-a-1">
                                        <div className="mil-aic">
                                            <div className="mil-dscnt-star mil-invert">
                                                <img src="img/star.svg" alt="star"/>
                                                <div className="mil-fs-40 mil-lh-100 mil-m-3 mil-fw-700"><span
                                                    className="mil-counter" data-number="20">20</span>%
                                                </div>
                                            </div>
                                            <div>
                                                <p className="mil-m-1 mil-mb-15 mil-opacity-7">Hurry up!</p>
                                                <h3 className="mil-fs-32 mil-mb-20">Discount for the first
                                                    cleaning <span className="mil-m-4">*</span></h3>
                                                <p className="mil-m-1 mil-opacity-7">Limited time offer!</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mil-dscnt-part">
                                        <img src="img/discount-light.svg" alt="discount"/>
                                        <div className="mil-up-text mil-m-1">Get it now</div>
                                    </div>
                                </div>
=======
                                    <span className="mil-text-part mil-aic mil-bg-a-1">
                                        <span className="mil-aic">
                                            <span className="mil-dscnt-star mil-invert">
                                                <Image src="/img/star.svg" alt="" width={120} height={120} />
                                                <span className="mil-fs-40 mil-lh-100 mil-m-3 mil-fw-700">
                                                    {site.firstCleanDiscountPercent}%
                                                </span>
                                            </span>
                                            <span>
                                                <span className="mil-m-1 mil-mb-15 q-block">First time with us?</span>
                                                <span className="mil-fs-32 q-block mil-fw-600">
                                                    Take {site.firstCleanDiscountPercent}% off your first clean
                                                </span>
                                            </span>
                                        </span>
                                    </span>
                                    <span className="mil-dscnt-part">
                                        <Image src="/img/discount-light.svg" alt="" width={120} height={120} />
                                        <span className="mil-up-text mil-m-1">Claim my code</span>
                                    </span>
                                </button>
>>>>>>> Stashed changes
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}