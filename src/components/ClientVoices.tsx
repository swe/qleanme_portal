'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Parallax, Autoplay, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const reviews = [
    {
        id: 1,
        name: 'Anna Kowalski',
        photo: '/img/reviews/anna.png',
        text: "QleanMe has been cleaning my home for 8 months now. Their service is amazing! The team is always on time, very professional, and they pay attention to every little detail. My house looks spotless after every visit. I especially love how they organize everything while cleaning - it's like having a professional organizer come in. I've recommended QleanMe to all my friends in Coquitlam!"
    },
    {
        id: 2,
        name: 'James Mitchell',
        photo: '/img/reviews/james.png',
        text: "As a busy dad with three kids, keeping the house clean is impossible. QleanMe has been a game-changer for our family. They come every two weeks and the house sparkles. The cleaners are friendly with my kids and very respectful of our space. The eco-friendly products they use are safe for our pets too. Best service in Vancouver!"
    },
    {
        id: 3,
        name: 'Maria Santos',
        photo: '/img/reviews/maria.png',
        text: "I work from home and having a clean environment is crucial for my productivity. QleanMe's regular cleaning service keeps my workspace pristine without me even thinking about it. Their team is efficient, trustworthy, and always leaves everything looking perfect. Been using them for over a year - highly satisfied!"
    },
    {
        id: 4,
        name: 'David Chen',
        photo: '/img/reviews/david.png',
        text: "Moving can be stressful, but QleanMe's moving clean service made it so much easier. They deep cleaned our new place before we moved in, and did the exit clean on our old apartment. Everything was spotless - the landlord couldn't believe how clean we left it. Worth every dollar!"
    },
    {
        id: 5,
        name: 'Sarah Thompson',
        photo: '/img/reviews/sarah.png',
        text: "I've tried several cleaning services in Burnaby, and QleanMe is hands down the best. They're punctual, thorough, and the quality is consistently excellent. I love coming home to a perfectly clean house every other week. The subscription plan makes it affordable and hassle-free. Can't imagine life without them!"
    },
    {
        id: 6,
        name: 'Robert Davis',
        photo: '/img/reviews/robert.png',
        text: "QleanMe's deep cleaning service is incredible! They came in and tackled years of grime in our home. The difference was night and day - it felt like we moved into a new house. The team worked efficiently, was respectful of our belongings, and the results exceeded my expectations. I'm now a regular customer!"
    },
    {
        id: 7,
        name: 'Lisa Wong',
        photo: '/img/reviews/lisa.png',
        text: "I'm allergic to harsh chemicals, so finding a cleaning service that uses eco-friendly products was important. QleanMe uses safe, natural cleaning solutions and my allergies have never been triggered. Plus, the cleaning quality is outstanding. They've been cleaning my Richmond home for 6 months now and I couldn't be happier!"
    }
];

export default function ClientVoices() {
    const swiperRef = useRef<SwiperType | null>(null);
    const paginationRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const applyPhotosToPagination = useCallback(() => {
        const pagination = paginationRef.current;
        if (!pagination) return;
        
        const bullets = pagination.querySelectorAll('.swiper-pagination-bullet');
        bullets.forEach((bullet, index) => {
            const realIndex = index % reviews.length;
            const review = reviews[realIndex];
            if (review) {
                // Применяем border-radius к контейнеру bullet
                (bullet as HTMLElement).style.borderRadius = '50%';
                (bullet as HTMLElement).style.overflow = 'hidden';
                
                const dot = bullet.querySelector('.mil-custom-dot') as HTMLElement;
                if (dot) {
                    dot.style.backgroundImage = `url('${review.photo}')`;
                    dot.style.backgroundSize = 'cover';
                    dot.style.backgroundPosition = 'center center';
                    dot.style.backgroundRepeat = 'no-repeat';
                    dot.style.backgroundColor = 'transparent';
                    dot.style.borderRadius = '50%';
                    dot.style.width = '100%';
                    dot.style.height = '100%';
                    dot.style.position = 'absolute';
                    dot.style.top = '0';
                    dot.style.left = '0';
                }
            }
        });
    }, []);

    useEffect(() => {
        // Применяем фотографии после монтирования и при изменении активного слайда
        const timer = setTimeout(() => {
            applyPhotosToPagination();
        }, 200);
        return () => clearTimeout(timer);
    }, [activeIndex, applyPhotosToPagination]);

    return (
        <section className="mil-p-0-f mil-relative" id="reviews">
            <img src="/img/bg.png" alt="background" className="mil-bg mil-bg-position-top" />
            
            <div className="container">
                <div className="mil-section-title mil-mb-f">
                    <h2 className="mil-fs-36">Clients Voices</h2>
                    <div className="mil-dots"></div>
                    <b className="mil-fs-24">06</b>
                </div>

                <div className="row mil-jcc">
                    <div className="col-lg-8 mil-relative">
                        {/* Swiper container */}
                        <Swiper
                            modules={[Navigation, Parallax, Autoplay, Pagination]}
                            speed={800}
                            parallax={true}
                            slidesPerView={1}
                            spaceBetween={0}
                            loop={true}
                            autoplay={{
                                delay: 5000,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true,
                            }}
                            pagination={{
                                el: '.mil-revi-pagination',
                                clickable: true,
                                bulletClass: 'swiper-pagination-bullet',
                                bulletActiveClass: 'swiper-pagination-bullet-active',
                                renderBullet: function (index, className) {
                                    return `<span class="${className}">
                                        <span class="mil-custom-dot"></span>
                                    </span>`;
                                },
                            }}
                            onSwiper={(swiper) => {
                                swiperRef.current = swiper;
                                setActiveIndex(swiper.realIndex);
                                setTimeout(() => {
                                    applyPhotosToPagination();
                                }, 150);
                            }}
                            onSlideChange={(swiper) => {
                                setActiveIndex(swiper.realIndex);
                            }}
                            className="mil-reviews-slider mil-mb-60"
                        >
                            {reviews.map((review) => (
                                <SwiperSlide key={review.id}>
                                    <div 
                                        className="mil-review-frame mil-tac"
                                        data-swiper-parallax="-600"
                                        data-swiper-parallax-opacity="0"
                                        data-swiper-parallax-scale=".6"
                                    >
                                        <h5 className="mil-fs-28 mil-m-1 mil-mb-30">{review.name}</h5>
                                        <div 
                                            className="mil-fs-72 mil-a-2 mil-lh-100 mil-mb-20 mil-quote-transform"
                                        >
                                            <i>&quot;</i>
                                        </div>
                                        <p className="mil-fs-22 mil-m-1 mil-lh-200">
                                            {review.text}
                                        </p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Custom pagination with photos */}
                        <div ref={paginationRef} className="mil-revi-pagination mil-mb-60"></div>

                        {/* Rating */}
                        <div className="mil-aic mil-jcc">
                            <p className="mil-mr-15">Overall:</p>
                            <i className="fa-solid fa-star mil-fs-20 mil-a-1 mil-mr-5"></i>
                            <i className="fa-solid fa-star mil-fs-20 mil-a-1 mil-mr-5"></i>
                            <i className="fa-solid fa-star mil-fs-20 mil-a-1 mil-mr-5"></i>
                            <i className="fa-solid fa-star mil-fs-20 mil-a-1 mil-mr-5"></i>
                            <i className="fa-solid fa-star mil-fs-20 mil-a-1 mil-mr-15"></i>
                            <p>4.92/5.0</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
