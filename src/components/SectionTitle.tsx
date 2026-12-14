import type { ReactNode } from 'react';
import { withDot } from './HeadingDot';

interface SectionTitleProps {
    children: ReactNode;
    number?: string;
    id?: string;
    as?: 'h1' | 'h2';
}

export default function SectionTitle({ children, number, id, as: Tag = 'h2' }: SectionTitleProps) {
    return (
        <div className="mil-section-title mil-mb-f">
            <Tag id={id} className="mil-fs-36">
                {withDot(children)}
            </Tag>
            <div className="mil-dots" aria-hidden="true"></div>
            {number && (
                <b className="mil-fs-24 q-section-number" data-number={number} aria-hidden="true"></b>
            )}
        </div>
    );
}
