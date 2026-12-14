'use client';

import { useEffect, useState } from 'react';
import Modal from './Modal';
import { withDot } from '@/components/HeadingDot';

interface VerificationModalProps {
    isOpen: boolean;
    /** As typed by the customer, e.g. "(604) 555-0123". */
    phone: string;
    onClose: () => void;
    onVerified: (token: string) => void;
}

const RESEND_SECONDS = 30;

async function post(url: string, body: object) {
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error ?? 'Something went wrong. Try again.');
    return data;
}

export default function VerificationModal({ isOpen, phone, onClose, onVerified }: VerificationModalProps) {
    const [sentTo, setSentTo] = useState<string | null>(null);
    const [code, setCode] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [cooldown, setCooldown] = useState(0);

    useEffect(() => {
        if (cooldown <= 0) return;
        const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
        return () => clearTimeout(timer);
    }, [cooldown]);

    const codeSent = sentTo === phone;

    async function sendCode() {
        setBusy(true);
        setError('');
        try {
            await post('/api/verification/send-code', { phone });
            setSentTo(phone);
            setCode('');
            setCooldown(RESEND_SECONDS);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'We couldn\'t send the code.');
        } finally {
            setBusy(false);
        }
    }

    async function checkCode(e: React.FormEvent) {
        e.preventDefault();
        if (code.length !== 6) {
            setError('The code is 6 digits.');
            return;
        }
        setBusy(true);
        setError('');
        try {
            const data = await post('/api/verification/verify-code', { phone, code });
            onVerified(data.token);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'That code didn\'t work.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} labelledBy="verify-title" windowClassName="q-modal-window" closeDisabled={busy}>
            <h2 id="verify-title" className="mil-fs-32 mil-mb-20">
                {withDot('Quick check on your number')}
            </h2>
            {!codeSent ? (
                <>
                    <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                        We&apos;ll text a 6-digit code to <strong>{phone}</strong>. It&apos;s how we make sure we can reach you on
                        the day.
                    </p>
                    <button type="button" className="mil-btn mil-bg-a-1 mil-br-xl mil-hover-bri-105" onClick={sendCode} disabled={busy}>
                        {busy ? 'Sending...' : 'Text me the code'}
                    </button>
                </>
            ) : (
                <form onSubmit={checkCode}>
                    <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                        We sent a code to <strong>{phone}</strong>. It can take a few seconds to arrive.
                    </p>
                    <div className="q-bk-field">
                        <label htmlFor="verify-code">6-digit code</label>
                        <input
                            id="verify-code"
                            className="q-code-input"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            pattern="\d{6}"
                            maxLength={6}
                            value={code}
                            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                            aria-invalid={Boolean(error)}
                            required
                        />
                    </div>
                    <div className="q-form-row">
                        <button
                            type="button"
                            className="q-bk-link"
                            onClick={sendCode}
                            disabled={busy || cooldown > 0}
                        >
                            {cooldown > 0 ? `Send a new code in ${cooldown}s` : 'Send a new code'}
                        </button>
                        <button type="submit" className="mil-btn mil-bg-a-1 mil-br-xl mil-hover-bri-105" disabled={busy}>
                            {busy ? 'Checking...' : 'Confirm and pay'}
                        </button>
                    </div>
                </form>
            )}
            <p className="q-form-status" role="alert" data-tone={error ? 'error' : undefined}>
                {error}
            </p>
        </Modal>
    );
}
