'use client';

import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import {
    ADDON_OPTIONS,
    AREA_MAX,
    AREA_MIN,
    AREA_STEP,
    CLEANING_OPTIONS,
    INCLUDED_ITEMS,
    ROOMS_MAX,
    addonAvailable,
    calculateQuote,
    chosenAddons,
    formatCad,
    presetArea,
    type AddonId,
    type CleaningId,
    type QuoteInput,
} from '@/lib/pricing';
import { OUT_OF_AREA_MESSAGE, TIME_SLOTS, bookingWindow, formatPhoneInput, missingUnitMessage, orderSchema, type OrderInput } from '@/lib/order';
import { addonLabels, cleaningLabel, crewLabel, formatServiceDate, homeSummary } from '@/lib/orderSummary';
import { site } from '@/content/site';
import SectionTitle from '../SectionTitle';
import VerificationModal from '../VerificationModal';
import { Field, ServiceTile, Stepper } from './fields';
import AddressInput, { type AddressPick } from './AddressInput';
import { fullAddress, isOutsideArea, parseUnit } from '@/lib/address';
import Icon from '@/components/icons/Icon';

const STEPS = ['Your place', 'Details and payment'] as const;
const PLACE_FIELDS = ['date', 'time', 'address', 'unit', 'buzzer'];
const MOVE_INCLUDED = ['Inside oven and fridge', 'Inside cabinets and drawers'];

type Details = { name: string; email: string; phone: string; address: string; unit: string; buzzer: string; notes: string };
type Errors = Partial<Record<string, string>>;

interface BookingFlowProps {
    initialCleaning?: CleaningId;
    number?: string;
    title?: string;
}

export default function BookingFlow({ initialCleaning = 'regular', number, title = 'How much for a clean?' }: BookingFlowProps) {
    const [step, setStep] = useState(0);
    const [cleaning, setCleaning] = useState<CleaningId>(initialCleaning);
    const [bedrooms, setBedrooms] = useState(1);
    const [bathrooms, setBathrooms] = useState(1);
    const [otherRooms, setOtherRooms] = useState(0);
    const [areaOverride, setAreaOverride] = useState<number | null>(null);
    const [cleaners, setCleaners] = useState<1 | 2>(1);
    const [addons, setAddons] = useState<AddonId[]>([]);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [details, setDetails] = useState<Details>({ name: '', email: '', phone: '', address: '', unit: '', buzzer: '', notes: '' });
    /** Unit and buzzer slide in once there's an address: picked from the list, or typed and left. */
    const [addressSet, setAddressSet] = useState(false);
    const [addressPick, setAddressPick] = useState<AddressPick | null>(null);
    const [errors, setErrors] = useState<Errors>({});
    const [formError, setFormError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [verifyOpen, setVerifyOpen] = useState(false);
    const headingRef = useRef<HTMLHeadingElement>(null);

    const dates = useMemo(() => bookingWindow(), []);
    const areaSqft = areaOverride ?? presetArea(bedrooms, bathrooms);
    const quoteInput: QuoteInput = {
        cleaning,
        bedrooms,
        bathrooms,
        otherRooms,
        areaSqft,
        cleaners,
        addons: addons.filter((id) => addonAvailable(id, cleaning)),
    };
    const quote = calculateQuote(quoteInput);
    const outOfArea = details.address.trim().length >= 6 && isOutsideArea(details.address, site.serviceArea.postalPrefixes, addressPick?.city);

    const order: OrderInput = {
        quote: quoteInput,
        date,
        time: time as OrderInput['time'],
        ...details,
        requestId: '00000000-0000-4000-8000-000000000000',
    };

    /** Returns the first field with a problem, or null when every listed field is valid. */
    function validate(fields: string[]): string | null {
        const result = orderSchema.safeParse(order);
        const found: Errors = {};
        if (!result.success) {
            for (const issue of result.error.issues) {
                const key = String(issue.path[0] ?? '');
                if (fields.includes(key) && !found[key]) found[key] = issue.message;
            }
        }
        const unitProblem = missingUnitMessage(order.unit ?? '');
        if (fields.includes('unit') && unitProblem) found.unit ??= unitProblem;
        if (fields.includes('address') && outOfArea) found.address ??= OUT_OF_AREA_MESSAGE;
        setErrors(found);
        return fields.find((f) => found[f]) ?? null;
    }

    function focusField(key: string) {
        requestAnimationFrame(() => document.getElementById(`bk-${key}`)?.focus());
    }

    function goTo(index: number) {
        setStep(index);
        setFormError('');
        requestAnimationFrame(() => {
            headingRef.current?.focus({ preventScroll: true });
            document.getElementById('booking')?.scrollIntoView({ block: 'start' });
        });
    }

    function updateDetail(key: keyof Details, value: string) {
        setDetails((d) => ({ ...d, [key]: key === 'phone' ? formatPhoneInput(value) : value }));
        if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    }

    function clearError(key: string) {
        if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    }

    /** Moves a unit typed into the address ("304-1000 Beach Ave") into the Unit field. */
    function moveTypedUnit() {
        if (details.address.trim().length >= 6) setAddressSet(true);
        if (details.unit) return;
        const parsed = parseUnit(details.address);
        if (!parsed.unit) return;
        setDetails((d) => ({ ...d, address: parsed.street, unit: parsed.unit! }));
        clearError('unit');
    }

    function toggleAddon(id: AddonId) {
        setAddons((list) => (list.includes(id) ? list.filter((a) => a !== id) : [...list, id]));
    }

    async function startCheckout(verificationToken?: string) {
        setSubmitting(true);
        setFormError('');
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...order, requestId: crypto.randomUUID(), verificationToken }),
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok || !data.url) {
                throw new Error(data.error ?? 'We couldn\'t start the payment. Nothing was charged.');
            }
            window.location.assign(data.url);
        } catch (error) {
            setFormError(error instanceof Error ? error.message : 'Something went wrong. Nothing was charged. Please try again.');
            setSubmitting(false);
        }
    }

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        if (step === 0) {
            const problem = validate(PLACE_FIELDS);
            if (problem) {
                focusField(problem);
                return;
            }
            goTo(1);
            return;
        }
        const problem = validate([...PLACE_FIELDS, 'name', 'email', 'phone', 'notes']);
        if (problem) {
            if (PLACE_FIELDS.includes(problem)) goTo(0);
            focusField(problem);
            return;
        }
        setSubmitting(true);
        const status = await fetch('/api/verification/status')
            .then((r) => r.json())
            .catch(() => ({ smsVerification: false }));
        if (status.smsVerification) {
            setSubmitting(false);
            setVerifyOpen(true);
            return;
        }
        await startCheckout();
    }

    const priceLabel = formatCad(quote.total);
    const subtotalLabel = formatCad(quote.subtotal);
    const hours = Math.max(1, Math.round(quote.hoursOnSite * 2) / 2);
    const hoursLabel = `About ${hours} hour${hours === 1 ? '' : 's'} with ${cleaners === 2 ? 'two cleaners' : 'one cleaner'}`;
    const areaLabel = areaSqft >= AREA_MAX ? '1,800+ sq ft' : `${areaSqft.toLocaleString('en-CA')} sq ft`;
    const needsNumber = addressPick !== null && !/^\d/.test(addressPick.label);
    const addressHint =
        errors.address ??
        (needsNumber ? 'Add the building number at the start.' : null) ??
        (outOfArea ? OUT_OF_AREA_MESSAGE : null);
    const included = cleaning === 'move' ? [...INCLUDED_ITEMS, ...MOVE_INCLUDED] : INCLUDED_ITEMS;

    return (
        <section className="mil-p-0-15 q-bk" id="booking" aria-labelledby="booking-title">
            <div className="container">
                <SectionTitle id="booking-title" number={number}>
                    {title}
                </SectionTitle>

                <ol className="q-bk-steps" aria-label="Booking steps">
                    {STEPS.map((label, i) => (
                        <li key={label} className={i === step ? 'is-current' : i < step ? 'is-done' : ''}>
                            {i < step ? (
                                <button type="button" onClick={() => goTo(i)}>
                                    <span className="q-bk-step-num" aria-hidden="true">
                                        <Icon name="check" />
                                    </span>
                                    {label}
                                    <span className="q-sr-only"> (done, edit)</span>
                                </button>
                            ) : (
                                <span aria-current={i === step ? 'step' : undefined}>
                                    <span className="q-bk-step-num" aria-hidden="true">{i + 1}</span>
                                    {label}
                                </span>
                            )}
                        </li>
                    ))}
                </ol>

                <form onSubmit={submit} noValidate>
                    <h3 ref={headingRef} tabIndex={-1} className={step === 0 ? 'q-sr-only' : 'mil-fs-28 mil-lh-140 mil-mb-30'}>
                        {step === 0 ? 'Tell us about your place.' : 'Let\'s make it official.'}
                    </h3>

                    {step === 0 && (
                        <div className="q-calc">
                            <label className="q-tile q-tile-select q-calc-cleaning">
                                <span className="q-tile-caption">What needs cleaning?</span>
                                <select value={cleaning} onChange={(e) => setCleaning(e.target.value as CleaningId)}>
                                    {CLEANING_OPTIONS.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <div className={`q-tile q-tile-select q-calc-date${errors.date ? ' is-invalid' : ''}`}>
                                <label htmlFor="bk-date" className="q-tile-caption">
                                    When should we come over?
                                </label>
                                <input
                                    id="bk-date"
                                    type="date"
                                    min={dates.min}
                                    max={dates.max}
                                    value={date}
                                    aria-invalid={Boolean(errors.date)}
                                    aria-describedby={errors.date ? 'bk-date-error' : undefined}
                                    onChange={(e) => {
                                        setDate(e.target.value);
                                        clearError('date');
                                    }}
                                    required
                                />
                                {errors.date && (
                                    <span id="bk-date-error" className="q-bk-error">
                                        {errors.date}
                                    </span>
                                )}
                            </div>

                            <div className={`q-tile q-tile-select q-calc-time${errors.time ? ' is-invalid' : ''}`}>
                                <label htmlFor="bk-time" className="q-tile-caption">
                                    Arrival time
                                </label>
                                <select
                                    id="bk-time"
                                    value={time}
                                    aria-invalid={Boolean(errors.time)}
                                    aria-describedby={errors.time ? 'bk-time-error' : undefined}
                                    onChange={(e) => {
                                        setTime(e.target.value);
                                        clearError('time');
                                    }}
                                    required
                                >
                                    <option value="" disabled>
                                        Select time
                                    </option>
                                    {TIME_SLOTS.map((slot) => (
                                        <option key={slot} value={slot}>
                                            {slot}
                                        </option>
                                    ))}
                                </select>
                                {errors.time && (
                                    <span id="bk-time-error" className="q-bk-error">
                                        {errors.time}
                                    </span>
                                )}
                            </div>

                            <fieldset className="q-tile q-calc-crew">
                                <legend className="q-tile-caption">Cleaners</legend>
                                <div className="q-crew-options">
                                    {([1, 2] as const).map((n) => (
                                        <label key={n} className="q-crew-option">
                                            <input type="radio" name="cleaners" className="q-sr-only" checked={cleaners === n} onChange={() => setCleaners(n)} />
                                            <span>{n}</span>
                                            <span className="q-sr-only">{n === 1 ? ' cleaner' : ' cleaners'}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            <div className={`q-tile q-tile-row q-calc-address${addressSet ? ' has-extras' : ''}${errors.address || errors.unit || errors.buzzer ? ' is-invalid' : ''}`}>
                                <label htmlFor="bk-address" className="q-tile-label">
                                    Address
                                </label>
                                <div className="q-tile-control q-calc-address-control">
                                    <AddressInput
                                        id="bk-address"
                                        placeholder="Your downtown condo address..."
                                        aria-invalid={Boolean(errors.address)}
                                        aria-describedby={addressHint ? 'bk-address-hint' : undefined}
                                        value={details.address}
                                        onChange={(value, pick) => {
                                            updateDetail('address', value);
                                            setAddressPick(pick);
                                            setAddressSet(pick !== null);
                                            if (pick?.unit) updateDetail('unit', pick.unit);
                                        }}
                                        onBlur={moveTypedUnit}
                                    />
                                    {addressHint && (
                                        <span id="bk-address-hint" className={errors.address ? 'q-bk-error' : 'q-bk-hint'}>
                                            {addressHint}
                                        </span>
                                    )}
                                </div>
                                {(addressSet || errors.unit || errors.buzzer) && (
                                    <div className="q-calc-extras">
                                        <div className={`q-tile-control${errors.unit ? ' is-invalid' : ''}`}>
                                            <label htmlFor="bk-unit" className="q-sr-only">
                                                Unit number
                                            </label>
                                            <input
                                                id="bk-unit"
                                                autoComplete="address-line2"
                                                placeholder="Unit #"
                                                maxLength={16}
                                                aria-invalid={Boolean(errors.unit)}
                                                aria-describedby={errors.unit ? 'bk-unit-error' : undefined}
                                                value={details.unit}
                                                onChange={(e) => updateDetail('unit', e.target.value)}
                                                required
                                            />
                                            {errors.unit && (
                                                <span id="bk-unit-error" className="q-bk-error">
                                                    {errors.unit}
                                                </span>
                                            )}
                                        </div>
                                        <div className={`q-tile-control${errors.buzzer ? ' is-invalid' : ''}`}>
                                            <label htmlFor="bk-buzzer" className="q-sr-only">
                                                Buzzer code
                                            </label>
                                            <input
                                                id="bk-buzzer"
                                                autoComplete="off"
                                                placeholder="Buzzer"
                                                maxLength={12}
                                                aria-invalid={Boolean(errors.buzzer)}
                                                aria-describedby={errors.buzzer ? 'bk-buzzer-error' : undefined}
                                                value={details.buzzer}
                                                onChange={(e) => updateDetail('buzzer', e.target.value)}
                                            />
                                            {errors.buzzer && (
                                                <span id="bk-buzzer-error" className="q-bk-error">
                                                    {errors.buzzer}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="q-tile q-tile-row q-calc-area">
                                <label htmlFor="bk-area" className="q-tile-label">
                                    Size
                                </label>
                                <div className="q-tile-control">
                                    <input
                                        id="bk-area"
                                        className="q-bk-range"
                                        style={{ '--q-fill': `${((areaSqft - AREA_MIN) / (AREA_MAX - AREA_MIN)) * 100}%` } as React.CSSProperties}
                                        type="range"
                                        min={AREA_MIN}
                                        max={AREA_MAX}
                                        step={AREA_STEP}
                                        value={areaSqft}
                                        aria-valuetext={areaLabel}
                                        onChange={(e) => setAreaOverride(Number(e.target.value))}
                                    />
                                    <span className="q-bk-hint">
                                        Not sure? Leave it. We&apos;ve guessed from your rooms.
                                        {areaOverride !== null && (
                                            <>
                                                {' '}
                                                <button type="button" className="q-bk-link" onClick={() => setAreaOverride(null)}>
                                                    Use our guess
                                                </button>
                                            </>
                                        )}
                                    </span>
                                </div>
                                <output htmlFor="bk-area" className="q-tile-value">
                                    {areaLabel}
                                </output>
                            </div>

                            <fieldset className="q-tile q-calc-rooms">
                                <legend className="q-sr-only">Rooms</legend>
                                <Stepper id="bk-bedrooms" label="Bedrooms" icon="bed" value={bedrooms} min={1} max={ROOMS_MAX} onChange={setBedrooms} />
                                <Stepper id="bk-bathrooms" label="Bathrooms" icon="toilet" value={bathrooms} min={1} max={ROOMS_MAX} onChange={setBathrooms} />
                                <Stepper id="bk-other" label="Other rooms" icon="couch" value={otherRooms} min={0} max={ROOMS_MAX} onChange={setOtherRooms} />
                                <p className="q-bk-hint">Den, office, or a separate dining or family room.</p>
                            </fieldset>

                            <div className="q-calc-services" role="group" aria-label="Included in every clean">
                                {included.map((item) => (
                                    <ServiceTile key={item} included>
                                        {item}
                                    </ServiceTile>
                                ))}
                            </div>

                            <fieldset className="q-calc-services q-calc-addons">
                                <legend className="q-calc-addons-title">Extras</legend>
                                {ADDON_OPTIONS.filter((option) => option.for.includes(cleaning)).map((option) => (
                                    <ServiceTile
                                        key={option.id}
                                        checked={addons.includes(option.id)}
                                        onChange={() => toggleAddon(option.id)}
                                        price={`+${formatCad(option.price)}`}
                                        detail={option.detail}
                                    >
                                        {option.label}
                                    </ServiceTile>
                                ))}
                            </fieldset>

                            <div className="q-tile q-calc-footer">
                                <p className="q-calc-footer-note">
                                    {hoursLabel}. Fixed price, you don&apos;t pay until the last step.
                                </p>
                                <p className="q-calc-total">
                                    <strong aria-live="polite">{subtotalLabel}</strong>{' '}
                                    <span>+ GST</span>
                                </p>
                                <button type="submit" className="mil-btn mil-bg-a-2 mil-icon-btn mil-br-xl mil-hover-bri-105 q-calc-next">
                                    <span>Continue</span>
                                    <Icon name="arrow-right" />
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 0 && (
                        <p className="q-note mil-mt-15">
                            Supplies are included. 5% GST is added at the last step. Paid parking, or a job much bigger than the
                            one you booked, is only added with your OK. Details are in our{' '}
                            <Link href="/terms" className="mil-a-2">
                                Terms
                            </Link>
                            . Need something we don&apos;t list?{' '}
                            <Link href="/contact" className="mil-a-2">
                                Tell us
                            </Link>{' '}
                            and we&apos;ll sort it out.
                        </p>
                    )}

                    {step === 1 && (
                        <div className="row">
                            <div className="col-lg-8 mil-mb-15">
                                <div className="q-bk-card mil-bg-m-4 mil-br-md">
                                    <div className="row">
                                        <div className="col-md-6">
                                            <Field id="bk-name" label="Your name" error={errors.name}>
                                                {(props) => (
                                                    <input {...props} autoComplete="name" value={details.name} onChange={(e) => updateDetail('name', e.target.value)} required />
                                                )}
                                            </Field>
                                        </div>
                                        <div className="col-md-6">
                                            <Field id="bk-phone" label="Phone" error={errors.phone} hint="We text you when we're on the way.">
                                                {(props) => (
                                                    <input
                                                        {...props}
                                                        type="tel"
                                                        inputMode="tel"
                                                        autoComplete="tel-national"
                                                        placeholder="(604) 555-0123"
                                                        value={details.phone}
                                                        onChange={(e) => updateDetail('phone', e.target.value)}
                                                        required
                                                    />
                                                )}
                                            </Field>
                                        </div>
                                        <div className="col-12">
                                            <Field id="bk-email" label="Email" error={errors.email} hint="For your receipt and booking details.">
                                                {(props) => (
                                                    <input {...props} type="email" inputMode="email" autoComplete="email" value={details.email} onChange={(e) => updateDetail('email', e.target.value)} required />
                                                )}
                                            </Field>
                                        </div>
                                        <div className="col-12">
                                            <Field id="bk-notes" label="Anything we should know? (optional)" error={errors.notes} hint="How to get in, parking, pets, a room to skip.">
                                                {(props) => (
                                                    <textarea {...props} rows={3} maxLength={500} value={details.notes} onChange={(e) => updateDetail('notes', e.target.value)} />
                                                )}
                                            </Field>
                                        </div>
                                    </div>

                                    <div className="q-bk-nav">
                                        <button type="button" className="mil-btn mil-sm mil-bg-m-3 mil-br-xl" onClick={() => goTo(0)}>
                                            Back
                                        </button>
                                        <button type="submit" className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105 q-bk-next" disabled={submitting}>
                                            {submitting ? 'Getting things ready...' : `Pay ${priceLabel}`}
                                            <Icon name="lock" className="mil-bg-m-1 mil-a-1" />
                                        </button>
                                    </div>
                                    <p className="q-form-status" role="alert" data-tone={formError ? 'error' : undefined}>
                                        {formError}
                                    </p>
                                    <p className="q-bk-hint">
                                        You&apos;ll pay on Stripe&apos;s secure page. Change or cancel more than {site.cancellationNoticeHours} hours before your start time and it&apos;s free. Closer than that, we may keep up to 50% of the price (see our{' '}
                                        <Link href="/terms" className="mil-a-2">
                                            Terms
                                        </Link>
                                        ). If we miss something, tell us within {site.reCleanWindowHours} hours and we&apos;ll redo it at no charge.
                                    </p>
                                </div>
                            </div>

                            <div className="col-lg-4 mil-mb-15">
                                <aside className="q-bk-summary mil-bg-m-1 mil-br-md" aria-label="Your booking">
                                    <h3 className="mil-fs-24 mil-lh-120 mil-mb-20">Here&apos;s what we&apos;ve got.</h3>
                                    <p className="q-bk-summary-kicker">{cleaningLabel(cleaning)}</p>
                                    <p className="q-bk-summary-home">
                                        {homeSummary(quoteInput)}
                                    </p>
                                    <p className="q-bk-summary-home">{crewLabel(cleaners)}</p>
                                    {chosenAddons(quoteInput).length > 0 && (
                                        <p className="q-bk-summary-home">Extras: {addonLabels(quoteInput).join(', ')}</p>
                                    )}
                                    <p className="q-bk-summary-home">
                                        {formatServiceDate(date)}, {time}
                                    </p>
                                    <p className="q-bk-summary-home">
                                        {fullAddress(order.unit ?? '', details.address)}
                                        {details.buzzer && `, buzzer ${details.buzzer}`}
                                    </p>
                                    <dl className="q-bk-lines">
                                        <div>
                                            <dt>Subtotal</dt>
                                            <dd>{subtotalLabel}</dd>
                                        </div>
                                        <div>
                                            <dt>GST (5%)</dt>
                                            <dd>{formatCad(quote.gst)}</dd>
                                        </div>
                                        <div className="q-bk-total">
                                            <dt>Total</dt>
                                            <dd>{priceLabel}</dd>
                                        </div>
                                    </dl>
                                    <p className="q-bk-summary-note">
                                        {hoursLabel}. The price is fixed, so if it takes us longer, that&apos;s on us.
                                    </p>
                                </aside>
                            </div>
                        </div>
                    )}

                    {/* On phones this bar replaces the in-grid total on step one, so it stays reachable there */}
                    <div className="q-bk-bar" aria-hidden={step === 0 ? undefined : true}>
                        <div>
                            <span className="q-bk-bar-label">{step === 0 ? 'Before GST' : 'Total'}</span>
                            <strong>{step === 0 ? subtotalLabel : priceLabel}</strong>
                        </div>
                        <button type="submit" className="mil-btn mil-sm mil-bg-a-1 mil-br-xl" tabIndex={step === 0 ? undefined : -1} disabled={submitting}>
                            {step === 0 ? 'Continue' : 'Pay'}
                        </button>
                    </div>
                </form>
            </div>

            <VerificationModal
                isOpen={verifyOpen}
                phone={details.phone}
                onClose={() => setVerifyOpen(false)}
                onVerified={(token) => {
                    setVerifyOpen(false);
                    startCheckout(token);
                }}
            />
        </section>
    );
}
