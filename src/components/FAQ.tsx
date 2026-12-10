'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { faq, type FaqItem } from '@/content/faq';
import { site } from '@/content/site';
import SectionTitle from './SectionTitle';
import Icon from '@/components/icons/Icon';

function Item({ item, open, onToggle, id }: { item: FaqItem; open: boolean; onToggle: () => void; id: string }) {
    return (
        <div className="mil-mb-15">
            <h3 className="q-faq-q">
                <button
                    type="button"
                    className={`mil-accordion mil-fw-600 mil-fs-20 ${open ? 'mil-active' : ''}`}
                    aria-expanded={open}
                    aria-controls={`${id}-panel`}
                    id={`${id}-button`}
                    onClick={onToggle}
                >
                    {item.q}
                    <span className={`mil-icon mil-sm mil-bg-m-3 ${open ? 'mil-rotated' : ''}`} aria-hidden="true">
                        +
                    </span>
                </button>
            </h3>
            <div
                id={`${id}-panel`}
                role="region"
                aria-labelledby={`${id}-button`}
                className={`mil-panel q-panel ${open ? 'mil-panel-open' : ''}`}
                inert={!open}
            >
                <div>
                    <p className="mil-lh-160 mil-fs-18">{item.a}</p>
                </div>
            </div>
        </div>
    );
}

export default function FAQ({ number, items = faq, title = 'Dirty little questions.' }: { number?: string; items?: FaqItem[]; title?: string }) {
    const [open, setOpen] = useState<number | null>(0);
    const baseId = useId();
    const half = Math.ceil(items.length / 2);
    const columns = [items.slice(0, half), items.slice(half)];

    return (
        <section className="mil-p-0-30" id="faq" aria-labelledby={`${baseId}-title`}>
            <div className="container">
                <SectionTitle id={`${baseId}-title`} number={number}>
                    {title}
                </SectionTitle>
                <div className="row mil-mb-60">
                    {columns.map((column, c) => (
                        <div key={c} className="col-lg-6">
                            {column.map((item, i) => {
                                const index = c * half + i;
                                return (
                                    <Item
                                        key={item.q}
                                        item={item}
                                        id={`${baseId}-${index}`}
                                        open={open === index}
                                        onToggle={() => setOpen(open === index ? null : index)}
                                    />
                                );
                            })}
                        </div>
                    ))}
                </div>
                <div className="mil-faq-cta q-form-row">
                    <p className="mil-fs-20 mil-lh-150">
                        Something we didn&apos;t cover? Call <a href={site.phone.href} className="mil-a-2">{site.phone.display}</a> or
                        send us a note and we&apos;ll get back to you.
                    </p>
                    <Link href="/contact" className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105">
                        Ask a question
                        <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
