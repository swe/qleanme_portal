import { ICONS, type IconName } from './paths';

interface IconProps {
    name: IconName;
    /** Classes for the wrapper, which the template styles like the old Font Awesome `<i>` (size, colour, circle). */
    className?: string;
}

/** Decorative inline SVG icon. Always hidden from screen readers; put the meaning in nearby text or an aria-label. */
export default function Icon({ name, className }: IconProps) {
    const [viewBox, d] = ICONS[name];
    return (
        <i className={className ? `q-icon ${className}` : 'q-icon'} aria-hidden="true">
            <svg viewBox={viewBox} focusable="false">
                <path d={d} />
            </svg>
        </i>
    );
}
