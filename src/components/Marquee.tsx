interface MarqueeProps {
    items: string[];
    /** Read once by screen readers; the scrolling copies are hidden from them. */
    label: string;
}

export default function Marquee({ items, label }: MarqueeProps) {
    const run = (hidden: boolean) => (
        <ul className="q-marquee-run" aria-hidden={hidden || undefined}>
            {items.map((item) => (
                <li key={item}>
                    {item}
                    <span className="q-marquee-sep" aria-hidden="true">
                        &#10022;
                    </span>
                </li>
            ))}
        </ul>
    );

    return (
        <div className="q-marquee" role="region" aria-label={label}>
            <div className="q-marquee-track">
                {run(false)}
                {run(true)}
            </div>
        </div>
    );
}
