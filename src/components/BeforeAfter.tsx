'use client';

import Image from 'next/image';
import { useState, type CSSProperties } from 'react';
import Icon from '@/components/icons/Icon';

interface BeforeAfterProps {
    before: string;
    after: string;
    alt: string;
    caption?: string;
}

export default function BeforeAfter({ before, after, alt, caption }: BeforeAfterProps) {
    const [position, setPosition] = useState(50);

    return (
        <figure className="q-compare-figure">
            <div className="q-compare mil-br-md" style={{ '--q-pos': `${position}%` } as CSSProperties}>
                <Image src={after} alt={`${alt}, after`} fill sizes="(max-width: 992px) 100vw, 1140px" className="q-compare-img" />
                <div className="q-compare-before" aria-hidden="true">
                    <Image src={before} alt="" fill sizes="(max-width: 992px) 100vw, 1140px" className="q-compare-img" />
                </div>
                <span className="q-compare-label q-compare-label-before" aria-hidden="true">
                    Before
                </span>
                <span className="q-compare-label q-compare-label-after" aria-hidden="true">
                    After
                </span>
                <span className="q-compare-handle" aria-hidden="true">
                    <Icon name="arrows-left-right" />
                </span>
                <input
                    type="range"
                    min={0}
                    max={100}
                    value={position}
                    onChange={(e) => setPosition(Number(e.target.value))}
                    className="q-compare-range"
                    aria-label="Drag to compare before and after"
                />
            </div>
            {caption && <figcaption className="q-note mil-mt-15">{caption}</figcaption>}
        </figure>
    );
}
