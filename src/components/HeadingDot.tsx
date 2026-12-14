import { Children, Fragment, type ReactNode } from 'react';

const CLOSING = /[.?!]$/;

/** Turns a heading's closing punctuation pink, or adds a pink full stop when it has none. */
export function withDot(content: ReactNode): ReactNode {
    if (typeof content === 'string') {
        const text = content.trimEnd();
        if (CLOSING.test(text)) {
            return (
                <>
                    {text.slice(0, -1)}
                    <span className="q-dot">{text.slice(-1)}</span>
                </>
            );
        }
        return (
            <>
                {text}
                <span className="q-dot">.</span>
            </>
        );
    }
    const parts = Children.toArray(content);
    if (parts.length > 1) {
        return [...parts.slice(0, -1), <Fragment key="dot">{withDot(parts[parts.length - 1])}</Fragment>];
    }
    return (
        <>
            {content}
            <span className="q-dot">.</span>
        </>
    );
}
