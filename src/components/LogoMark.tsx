/** The "C" mark. The letter takes the surrounding text colour, so it works on light and dark backgrounds. */
export default function LogoMark({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
            <path
                d="M88.4 24.4A46.1 46.1 0 1 0 88.4 75.6L71.5 67.1A27.5 27.5 0 1 1 71.5 32.9Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinejoin="round"
            />
            <circle cx="50" cy="50" r="13.8" fill="#FF2E88" />
        </svg>
    );
}
