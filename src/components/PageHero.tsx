import type { ReactNode } from 'react';
import { withDot } from './HeadingDot';

interface PageHeroProps {
    title: string;
    /** Optional second line of the headline. */
    titleEnd?: string;
    intro?: ReactNode;
    /** Page-specific panel on the right, below the headline on small screens. */
    aside?: ReactNode;
    /** Smaller headline and less space, for text-heavy pages like the legal ones. */
    compact?: boolean;
}

export default function PageHero({ title, titleEnd, intro, aside, compact = false }: PageHeroProps) {
    const size = compact ? 'q-fs-72' : 'mil-fs-100 mil-sm-fs-72';
    return (
        <div className={`mil-hero-inner mil-relative${compact ? ' q-hero-compact' : ''}`} id="top">
            <span className="mil-bg q-hero-glow" aria-hidden="true" />
            <div className="container">
                <div className="row mil-jcb q-hero-row">
                    <div className="col-lg-7">
                        <h1 className="q-hero-title">
                            <span className={`${size} mil-lh-110`}>{titleEnd ? title : withDot(title)}</span>
                            {titleEnd && (
                                <>
                                    {' '}
                                    <span className={`${size} mil-lh-110`}>{withDot(titleEnd)}</span>
                                </>
                            )}
                        </h1>
                        {intro && <div className="mil-fs-22 mil-lh-160 q-measure q-hero-intro">{intro}</div>}
                    </div>
                    {aside && <div className="col-lg-5 col-xl-4 q-hero-aside">{aside}</div>}
                </div>
            </div>
        </div>
    );
}
