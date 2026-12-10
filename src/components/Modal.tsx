'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Icon from '@/components/icons/Icon';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    labelledBy: string;
    children: ReactNode;
    /** Overlay class. Defaults to the plain white card style. */
    className?: string;
    windowClassName?: string;
    closeDisabled?: boolean;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select, textarea, [tabindex]:not([tabindex="-1"])';

export default function Modal({
    isOpen,
    onClose,
    labelledBy,
    children,
    className = 'q-modal',
    windowClassName = 'mil-popup-window',
    closeDisabled = false,
}: ModalProps) {
    const windowRef = useRef<HTMLDivElement>(null);
    const onCloseRef = useRef(onClose);
    const closeDisabledRef = useRef(closeDisabled);

    useEffect(() => {
        onCloseRef.current = onClose;
        closeDisabledRef.current = closeDisabled;
    });

    useEffect(() => {
        if (!isOpen) return;
        const previouslyFocused = document.activeElement as HTMLElement | null;
        const node = windowRef.current;
        document.body.classList.add('q-modal-open');

        const focusFirst = setTimeout(() => {
            const first = node?.querySelector<HTMLElement>('input:not([tabindex="-1"]), button:not(.q-modal-close)') ?? node;
            first?.focus();
        }, 50);

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && !closeDisabledRef.current) {
                onCloseRef.current();
                return;
            }
            if (e.key !== 'Tab' || !node) return;
            const items = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
            if (items.length === 0) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };
        document.addEventListener('keydown', onKey);

        return () => {
            clearTimeout(focusFirst);
            document.removeEventListener('keydown', onKey);
            document.body.classList.remove('q-modal-open');
            previouslyFocused?.focus?.({ preventScroll: true });
        };
    }, [isOpen]);

    return (
        <div
            className={`${className} ${isOpen ? 'mil-active' : ''}`}
            onMouseDown={(e) => {
                if (e.target === e.currentTarget && !closeDisabled) onClose();
            }}
            aria-hidden={!isOpen}
            inert={!isOpen}
        >
            <div
                ref={windowRef}
                className={windowClassName}
                role="dialog"
                aria-modal="true"
                aria-labelledby={labelledBy}
                tabIndex={-1}
            >
                <button type="button" className="q-modal-close" onClick={onClose} disabled={closeDisabled} aria-label="Close">
                    <Icon name="xmark" />
                </button>
                {children}
            </div>
        </div>
    );
}
