import { Children, Fragment, type ReactNode } from 'react';

const QUESTION_OR_SHOUT = /[?!]$/;

/** Turns a heading's closing full stop pink, or adds one. Questions and exclamations are left alone. */
export function withDot(content: ReactNode): ReactNode {
    if (typeof content === 'string') {
        const text = content.trimEnd();
        if (QUESTION_OR_SHOUT.test(text)) return text;
        if (text.endsWith('.')) {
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
