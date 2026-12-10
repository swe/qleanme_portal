'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/icons/Icon';

export interface AddressPick {
    label: string;
    detail: string;
    city: string | null;
    /** A unit the customer typed into the address. The label never includes it. */
    unit: string | null;
}

interface AddressInputProps {
    id: string;
    value: string;
    /** `pick` is the chosen suggestion, or null while the customer is typing. */
    onChange: (value: string, pick: AddressPick | null) => void;
    onBlur?: () => void;
    'aria-invalid': boolean;
    'aria-describedby'?: string;
    placeholder?: string;
}

/** Free-text address field with BC address suggestions. Typing still works if the lookup fails. */
export default function AddressInput({ id, value, onChange, onBlur, placeholder, ...aria }: AddressInputProps) {
    const [suggestions, setSuggestions] = useState<AddressPick[]>([]);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(-1);
    const [query, setQuery] = useState('');
    const [source, setSource] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (query.trim().length < 3) return;
        const controller = new AbortController();
        const timer = setTimeout(async () => {
            setLoading(true);
            try {
                const response = await fetch(`/api/address/suggest?q=${encodeURIComponent(query)}`, { signal: controller.signal });
                const data: { suggestions?: AddressPick[]; source?: string } = await response.json();
                setSuggestions(data.suggestions ?? []);
                setSource(data.source ?? null);
                setActive(-1);
                setOpen(true);
            } catch {
                /* typing continues to work without suggestions */
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }, 300);
        return () => {
            clearTimeout(timer);
            controller.abort();
            setLoading(false);
        };
    }, [query]);

    const listId = `${id}-suggestions`;
    const showList = open && suggestions.length > 0;

    function choose(s: AddressPick) {
        const text = [s.label, s.detail].filter(Boolean).join(', ');
        onChange(text, s);
        setOpen(false);
        if (!/^\d/.test(s.label)) {
            requestAnimationFrame(() => inputRef.current?.setSelectionRange(0, 0));
        }
    }

    return (
        <div className="q-combo">
            <input
                ref={inputRef}
                id={id}
                {...aria}
                role="combobox"
                aria-expanded={showList}
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={showList && active >= 0 ? `${listId}-${active}` : undefined}
                autoComplete="street-address"
                placeholder={placeholder}
                value={value}
                onChange={(e) => {
                    onChange(e.target.value, null);
                    setQuery(e.target.value);
                }}
                onBlur={() => {
                    setTimeout(() => setOpen(false), 150);
                    onBlur?.();
                }}
                onKeyDown={(e) => {
                    if (!showList) return;
                    if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        setActive((i) => (i + 1) % suggestions.length);
                    } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
                    } else if (e.key === 'Enter' && active >= 0) {
                        e.preventDefault();
                        choose(suggestions[active]);
                    } else if (e.key === 'Escape') {
                        setOpen(false);
                    }
                }}
                required
            />
            <Icon name={loading ? 'circle-notch' : 'location-dot'} className={`q-combo-icon${loading ? ' is-loading' : ''}`} />
            {showList && (
                <ul id={listId} role="listbox" className="q-combo-list">
                    {suggestions.map((s, i) => (
                        <li
                            key={`${s.label}-${s.detail}`}
                            id={`${listId}-${i}`}
                            role="option"
                            aria-selected={i === active}
                            className={i === active ? 'is-active' : undefined}
                            onMouseDown={(e) => {
                                e.preventDefault();
                                choose(s);
                            }}
                        >
                            <strong>{s.unit && /^\d/.test(s.label) ? `${s.unit}-${s.label}` : s.label}</strong>
                            {s.detail && <span>{s.detail}</span>}
                        </li>
                    ))}
                    <li role="presentation" className="q-combo-credit">
                        {source === 'mapbox' && '© Mapbox · '}
                        {source === 'geoapify' && 'Powered by Geoapify · '}© OpenStreetMap contributors
                    </li>
                </ul>
            )}
        </div>
    );
}
