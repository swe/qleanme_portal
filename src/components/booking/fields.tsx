'use client';

import type { ReactNode } from 'react';
import Icon from '@/components/icons/Icon';
import type { IconName } from '@/components/icons/paths';

type ServiceTileProps =
    | { included: true; checked?: never; onChange?: never; children: ReactNode }
    | { included?: false; checked: boolean; onChange: () => void; price?: string; detail?: string; children: ReactNode };

export function ServiceTile(props: ServiceTileProps) {
    const { included, children } = props;
    if (included) {
        return (
            <div className="q-tile q-service is-included">
                <span className="q-service-tag">Included</span>
                <span className="q-service-title">{children}</span>
                <span className="q-service-check" aria-hidden="true">
                    <Icon name="check" />
                </span>
            </div>
        );
    }
    return (
        <label className={`q-tile q-service${props.checked ? ' is-checked' : ''}`}>
            <input className="q-sr-only" type="checkbox" checked={props.checked} onChange={props.onChange} />
            <span className="q-service-text">
                <span className="q-service-title">
                    {children}
                    {props.price && <span className="q-service-price"> {props.price}</span>}
                </span>
                {props.detail && <span className="q-service-detail">{props.detail}</span>}
            </span>
            <span className="q-service-check" aria-hidden="true">
                <Icon name="check" />
            </span>
        </label>
    );
}

interface StepperProps {
    id: string;
    label: string;
    icon: IconName;
    value: number;
    min: number;
    max: number;
    onChange: (value: number) => void;
}

export function Stepper({ id, label, icon, value, min, max, onChange }: StepperProps) {
    return (
        <div className="q-bk-stepper" role="group" aria-labelledby={`${id}-label`}>
            <span id={`${id}-label`} className="q-bk-stepper-label">
                <Icon name={icon} className="mil-a-2" />
                {label}
            </span>
            <span className="q-bk-stepper-controls">
                <button
                    type="button"
                    className="mil-room-btn"
                    onClick={() => onChange(Math.max(min, value - 1))}
                    disabled={value <= min}
                    aria-label={`Fewer ${label.toLowerCase()}`}
                >
                    −
                </button>
                <output className="mil-room-count" aria-live="polite" aria-label={`${value} ${label.toLowerCase()}`}>
                    {value}
                </output>
                <button
                    type="button"
                    className="mil-room-btn"
                    onClick={() => onChange(Math.min(max, value + 1))}
                    disabled={value >= max}
                    aria-label={`More ${label.toLowerCase()}`}
                >
                    +
                </button>
            </span>
        </div>
    );
}

interface FieldProps {
    id: string;
    label: string;
    error?: string;
    hint?: string;
    children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode;
}

export function Field({ id, label, error, hint, children }: FieldProps) {
    const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
    return (
        <div className="q-bk-field">
            <label htmlFor={id}>{label}</label>
            {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy })}
            {hint && (
                <span id={`${id}-hint`} className="q-bk-hint">
                    {hint}
                </span>
            )}
            {error && (
                <span id={`${id}-error`} className="q-bk-error">
                    {error}
                </span>
            )}
        </div>
    );
}
