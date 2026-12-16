'use client';

import { useState } from 'react';
import { formatPhoneInput } from '@/lib/order';
import { Field } from './booking/fields';

const TOPICS = [
    'A question before booking',
    'Change or cancel a booking',
    'Regular cleans on repeat',
    'Something went wrong',
    'Something else',
];

type Status = { tone: 'error' | 'success'; text: string } | null;

export default function ContactForm({ initialTopic = '' }: { initialTopic?: string }) {
    const topics = initialTopic && !TOPICS.includes(initialTopic) ? [initialTopic, ...TOPICS] : TOPICS;
    const [form, setForm] = useState({ name: '', email: '', phone: '', topic: initialTopic || TOPICS[0], message: '', website: '' });
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState<Status>(null);

    const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        setForm((f) => ({ ...f, [key]: key === 'phone' ? formatPhoneInput(e.target.value) : e.target.value }));

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        setSending(true);
        setStatus(null);
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.error ?? 'That didn\'t send. Please try again.');
            setStatus({ tone: 'success', text: 'Got it. We reply within a few hours during the day. No ghosting.' });
            setForm((f) => ({ ...f, message: '' }));
        } catch (error) {
            setStatus({ tone: 'error', text: error instanceof Error ? error.message : 'That didn\'t send.' });
        } finally {
            setSending(false);
        }
    }

    return (
        <form onSubmit={submit} className="mil-hero-form-frame mil-bg-m-4 mil-br-md q-bk-card" aria-labelledby="write-title">
            <h3 id="write-title" className="mil-fs-28 mil-lh-140 mil-mb-30">
                Send us a note
            </h3>
            <div className="q-honeypot" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input id="contact-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
            </div>
            <div className="row">
                <div className="col-md-6">
                    <Field id="contact-name" label="Name">
                        {(props) => <input {...props} autoComplete="name" value={form.name} onChange={set('name')} required minLength={2} />}
                    </Field>
                </div>
                <div className="col-md-6">
                    <Field id="contact-phone" label="Phone">
                        {(props) => (
                            <input {...props} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(604) 555-0123" value={form.phone} onChange={set('phone')} required />
                        )}
                    </Field>
                </div>
                <div className="col-12">
                    <Field id="contact-email" label="Email">
                        {(props) => <input {...props} type="email" autoComplete="email" value={form.email} onChange={set('email')} required />}
                    </Field>
                </div>
                <div className="col-12">
                    <Field id="contact-topic" label="What's it about?">
                        {(props) => (
                            <select {...props} value={form.topic} onChange={set('topic')} className="q-select">
                                {topics.map((topic) => (
                                    <option key={topic}>{topic}</option>
                                ))}
                            </select>
                        )}
                    </Field>
                </div>
                <div className="col-12">
                    <Field id="contact-message" label="Message">
                        {(props) => <textarea {...props} rows={5} maxLength={2000} value={form.message} onChange={set('message')} />}
                    </Field>
                </div>
            </div>
            <div className="q-form-row">
                <p className="q-note">
                    We only use your details to reply. <a href="/privacy" className="mil-a-2">Privacy policy</a>
                </p>
                <button className="mil-btn mil-bg-a-1 mil-br-xl mil-hover-bri-105" type="submit" disabled={sending}>
                    {sending ? 'Sending...' : 'Send'}
                </button>
            </div>
            <p className="q-form-status" role="status" data-tone={status?.tone}>
                {status?.text}
            </p>
        </form>
    );
}
