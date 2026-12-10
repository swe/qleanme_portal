'use client';

import { useState, useCallback } from 'react';

interface DiscountPopupProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DiscountPopup({ isOpen, onClose }: DiscountPopupProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
    });
    const [phoneValue, setPhoneValue] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [buttonText, setButtonText] = useState('Get it now');

    // Форматирование телефона в формат +1 (XXX) XXX-XXXX
    const formatUsPhone = useCallback((raw: string) => {
        const digits = raw.replace(/\D/g, "");
        const national = digits.replace(/^1/, "").slice(0, 10);
        const area = national.slice(0, 3);
        const mid = national.slice(3, 6);
        const last = national.slice(6, 10);

        let out = "+1";
        if (area.length) {
            out += ` ${area}`;
        } else {
            out += " ";
        }
        if (mid.length) out += ` ${mid}`;
        if (last.length) out += `-${last}`;
        return out;
    }, []);

    const handlePhoneChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const next = formatUsPhone(e.target.value);
        setPhoneValue(next);
    }, [formatUsPhone]);

    const handlePhonePaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const text = e.clipboardData.getData("text");
        const next = formatUsPhone(text);
        setPhoneValue(next);
    }, [formatUsPhone]);

    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Validate required fields
        if (!formData.name || !formData.email || !phoneValue) {
            alert('Please fill in all required fields (Name, Email, Phone)');
            return;
        }

        setIsSubmitting(true);
        setButtonText('Sending...');

        try {
            const response = await fetch('/api/telegram', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    phone: phoneValue,
                    service: 'Discount for the first cleaning',
                    message: 'Request for discount code',
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to send message');
            }

            // Success - show in button
            setButtonText('✓ Sent!');
            
            // Reset form
            setFormData({
                name: '',
                email: '',
            });
            setPhoneValue('');

            // Close popup after 2 seconds
            setTimeout(() => {
                onClose();
                setButtonText('Get it now');
            }, 2000);

        } catch (error) {
            console.error('Error submitting form:', error);
            const errorMessage = error instanceof Error ? error.message : 'An error occurred. Please try again later.';
            alert(`Error: ${errorMessage}`);
            setButtonText('Get it now');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Предотвращение закрытия при клике на само окно
    const handleWindowClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
    }, []);

    return (
<<<<<<< Updated upstream
        <div 
            className={`mil-discount-popup ${isOpen ? 'mil-active' : ''}`}
        >
            <div 
                className="mil-popup-window"
                onClick={handleWindowClick}
            >
                {/* Верхняя часть конверта */}
                <div className="mil-envelope-top">
                    <i 
                        className="fa-solid fa-xmark mil-close-popup" 
                        onClick={onClose}
                    ></i>
                    <svg viewBox="0 0 555 224" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g filter="url(#filter0_d_658_621)">
                            <path d="M15 180.242C15 169.665 20.5702 159.869 29.6603 154.461L262.16 16.1269C271.613 10.5024 283.387 10.5024 292.84 16.1269L525.34 154.461C534.43 159.869 540 169.665 540 180.242V205H15V180.242Z" fill="white" />
                        </g>
                        <path d="M90 153L277.931 43L465 153" stroke="#CC4E4E" strokeOpacity="0.04" strokeWidth="34" strokeLinecap="round" />
                        <defs>
                            <filter id="filter0_d_658_621" x="0" y="0.908447" width="555" height="223.092" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                <feOffset dy="4" />
                                <feGaussianBlur stdDeviation="7.5" />
                                <feComposite in2="hardAlpha" operator="out" />
                                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_658_621" />
                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_658_621" result="shape" />
                            </filter>
                        </defs>
                    </svg>
                    {/* Карточка скидки внутри конверта */}
                    <div className="mil-discount-card">
                        <div className="mil-text-part mil-aic mil-bg-a-1">
                            <div className="mil-aic">
                                <div className="mil-dscnt-star mil-invert">
                                    <img src="/img/star.svg" alt="star"/>
                                    <div className="mil-fs-40 mil-lh-100 mil-m-3 mil-fw-700"><span>20</span>%</div>
                                </div>
                                <div>
                                    <p className="mil-m-1 mil-mb-15 mil-opacity-7">Hurry up!</p>
                                    <h3 className="mil-fs-32 mil-mb-20">Discount for the first cleaning <span className="mil-m-4">*</span></h3>
                                    <p className="mil-m-1 mil-opacity-7">Limited time offer!</p>
                                </div>
=======
        <Modal isOpen={isOpen} onClose={onClose} labelledBy="discount-title" className="mil-discount-popup">
            <div className="mil-envelope-top">
                <div className="mil-discount-card">
                    <div className="mil-text-part mil-aic mil-bg-a-1">
                        <div className="mil-aic">
                            <div className="mil-dscnt-star mil-invert">
                                <Image src="/img/star.svg" alt="" width={120} height={120} />
                                <div className="mil-fs-40 mil-lh-100 mil-m-3 mil-fw-700">{site.firstCleanDiscountPercent}%</div>
                            </div>
                            <div>
                                <p className="mil-m-1 mil-mb-15">First time with us?</p>
                                <h2 id="discount-title" className="mil-fs-32 mil-mb-20">
                                    Take {site.firstCleanDiscountPercent}% off your first clean
                                </h2>
                                <p className="mil-m-1">One code per household.</p>
>>>>>>> Stashed changes
                            </div>
                        </div>
                        <div className="mil-dscnt-part">
                            <img src="/img/discount-light.svg" alt="discount"/>
                            <div className="mil-up-text mil-m-4">
                                <img src="/img/QleanLogo.png" alt="logo" style={{width: '11rem', height: 'auto', marginLeft: '-.5rem'}} />
                            </div>
                        </div>
                    </div>
                </div>

<<<<<<< Updated upstream
                {/* Тело конверта с формой */}
                <div className="mil-envelope-body mil-tac mil-br-lg">
                    <h4 className="mil-fs-36 mil-mb-60">🔥 Wow! That&apos;s so lucky! 🥳</h4>
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-6 mil-mb-15">
                                <div className="mil-input-frame">
                                    <input 
                                        type="text" 
                                        id="user-name-3" 
                                        name="name" 
                                        placeholder="Name" 
                                        className="mil-br-md mil-bg-m-3" 
                                        autoComplete="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <i className="far fa-user mil-a-2"></i>
                                </div>
                            </div>
                            <div className="col-6 mil-mb-15">
                                <div className="mil-input-frame">
                                    <input 
                                        type="email" 
                                        id="user-email-3" 
                                        name="email" 
                                        placeholder="Email" 
                                        className="mil-br-md mil-bg-m-3" 
                                        autoComplete="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <i className="far fa-at mil-a-2"></i>
                                </div>
                            </div>
                            <div className="col-md-12 mil-mb-15">
                                <div className="mil-input-frame">
                                    <input 
                                        type="tel" 
                                        id="user-phone-3" 
                                        name="phone" 
                                        className="mil-phone-input mil-br-md mil-bg-m-3" 
                                        placeholder="+1 (___) ___-____" 
                                        autoComplete="tel"
                                        value={phoneValue}
                                        onChange={handlePhoneChange}
                                        onPaste={handlePhonePaste}
                                        maxLength={15}
                                        required
                                    />
                                    <i className="far fa-solid fa-phone mil-a-2"></i>
                                </div>
                            </div>
                            <div className="col-lg-12 mil-aic mil-mt-15">
                                <p className="mil-fs-14 mil-m-2 mil-tal">By clicking the send button, you agree to the rules for processing personal data</p>
                                <button 
                                    className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105 mil-hover-scale mil-ml-60 mil-sm-ml-30" 
                                    type="submit"
                                    disabled={isSubmitting}
                                >
                                    {buttonText}
                                    <i className="far fa-solid fa-arrow-right mil-bg-m-1 mil-a-1"></i>
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
=======
            <div className="mil-envelope-body mil-tac mil-br-lg">
                <p className="mil-fs-24 mil-mb-40 mil-lh-140">Tell us where to send it and we&apos;ll email you the code. It takes about ten seconds.</p>
                <form onSubmit={handleSubmit} noValidate={false}>
                    <div className="q-honeypot" aria-hidden="true">
                        <label htmlFor="discount-website">Website</label>
                        <input id="discount-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                    </div>
                    <div className="row">
                        <div className="col-sm-6 mil-mb-15">
                            <div className="mil-input-frame">
                                <label htmlFor="discount-name" className="q-sr-only">Name</label>
                                <input id="discount-name" type="text" placeholder="Name" className="mil-br-md mil-bg-m-3" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} />
                                <Icon name="user" className="mil-a-2" />
                            </div>
                        </div>
                        <div className="col-sm-6 mil-mb-15">
                            <div className="mil-input-frame">
                                <label htmlFor="discount-email" className="q-sr-only">Email</label>
                                <input id="discount-email" type="email" placeholder="Email" className="mil-br-md mil-bg-m-3" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                <Icon name="at" className="mil-a-2" />
                            </div>
                        </div>
                        <div className="col-12 mil-mb-15">
                            <div className="mil-input-frame">
                                <label htmlFor="discount-phone" className="q-sr-only">Phone</label>
                                <input id="discount-phone" type="tel" inputMode="tel" placeholder="Phone, e.g. (604) 555-0123" className="mil-br-md mil-bg-m-3" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(formatPhoneInput(e.target.value))} required />
                                <Icon name="phone" className="mil-a-2" />
                            </div>
                        </div>
                        <div className="col-12 q-form-row">
                            <p className="mil-fs-14 mil-m-2 mil-tal">
                                We only use this to send your code and help with your booking. <a href="/privacy" className="mil-a-2">Privacy policy</a>
                            </p>
                            <button className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105" type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Sending...' : 'Send my code'}
                                <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                            </button>
                        </div>
                    </div>
                    <p className="q-form-status" role="status" data-tone={status?.tone}>
                        {status?.text}
                    </p>
                </form>
>>>>>>> Stashed changes
            </div>
        </div>
    );
}

