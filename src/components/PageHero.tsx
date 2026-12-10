import Image from 'next/image';
import type { ReactNode } from 'react';
import RotatingCircleText from './RotatingCircleText';
import ScrollDownButton from './ScrollDownButton';

interface PageHeroProps {
    /** First line of the headline, gets the star. */
    title: string;
    /** Optional second line, shown after the inline photo. */
    titleEnd?: string;
    intro?: ReactNode;
    showScrollCue?: boolean;
}

function Star() {
    return (
        <svg
            width="89"
            height="89"
            viewBox="0 0 89 89"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mil-text-star mil-sm-hidden q-page-star"
            aria-hidden="true"
        >
            <rect x="42.1406" y="13.0017" width="3.46874" height="62.7841" fill="#F6D62D" />
            <rect x="13.0078" y="45.2607" width="3.46874" height="62.7841" transform="rotate(-90 13.0078 45.2607)" fill="#F6D62D" />
            <rect x="21.5859" y="22.8096" width="3.46874" height="62.7841" transform="rotate(-45 21.5859 22.8096)" fill="#F6D62D" />
            <rect x="22.8125" y="67.2046" width="3.46874" height="62.7841" transform="rotate(-135 22.8125 67.2046)" fill="#F6D62D" />
        </svg>
    );
}

export default function PageHero({ title, titleEnd, intro, showScrollCue = true }: PageHeroProps) {
    return (
        <div className="mil-hero-inner mil-relative" id="top">
            <Image src="/img/bg.png" alt="" className="mil-bg" style={{ top: 0 }} fill priority sizes="100vw" />
            <div className="container mil-column mil-jcb mil-h-100">
                <div className="row mil-jcb mil-h-100">
                    <div className="col-lg-7 mil-mb-60">
                        <div className="mil-main-title mil-jcc mil-ais mil-column">
                            <h1 className="mil-column mil-sm-mb-0 mil-w-100 q-hero-title">
                                <span className="mil-word-frame">
                                    <Star />
                                    <span className="mil-fs-100 mil-sm-fs-72 mil-lh-110">{title}</span>
                                </span>
                                {titleEnd && (
                                    <span className="mil-word-frame mil-mb-40">
                                        <span className="mil-fs-100 mil-sm-fs-72 mil-lh-110">
                                            <Image
                                                src="/img/hero-img.jpg"
                                                alt=""
                                                width={240}
                                                height={93}
                                                className="mil-text-image mil-long mil-sm-hidden"
                                            />{' '}
                                            {titleEnd}
                                        </span>
                                    </span>
                                )}
                            </h1>
                            {intro && <div className="mil-fs-22 mil-lh-160 q-measure q-hero-intro">{intro}</div>}
                        </div>
                    </div>
                    {showScrollCue && (
                        <div className="mil-column col-lg-5 mil-jcb mil-aie mil-sm-ais mil-mb-60 mil-sm-hidden">
                            <div className="mil-circle-text-position">
                                <RotatingCircleText />
                                <ScrollDownButton />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
