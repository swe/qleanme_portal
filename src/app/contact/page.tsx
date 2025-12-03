'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RotatingCircleText from '@/components/RotatingCircleText';
import ScrollDownButton from '@/components/ScrollDownButton';
import AppleMap from '@/components/AppleMap';

export default function ContactPage() {
    const [isSelectOpen, setIsSelectOpen] = useState(false);
    const [selectedService, setSelectedService] = useState('Services');
    const [phoneValue, setPhoneValue] = useState<string>("");
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [buttonText, setButtonText] = useState('Send requests');
    const selectRef = useRef<HTMLDivElement>(null);

    // Close select when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
                setIsSelectOpen(false);
            }
        };

        if (isSelectOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isSelectOpen]);

    const formatUsPhone = useCallback((raw: string) => {
        const digits = raw.replace(/\D/g, "");
        const national = digits.replace(/^1/, "").slice(0, 10);
        const area = national.slice(0, 3);
        const mid = national.slice(3, 6);
        const last = national.slice(6, 10);

        let out = "+1";
        if (area.length) {
            out += ` (${area}`;
            if (mid.length) {
                out += `) ${mid}`;
                if (last.length) {
                    out += `-${last}`;
                }
            } else {
                out += ") ";
            }
        } else {
            out += " ";
        }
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

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleServiceSelect = (service: string) => {
        setSelectedService(service);
        setIsSelectOpen(false);
    };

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
                    service: selectedService !== 'Services' ? selectedService : null,
                    message: formData.message || null,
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
                message: ''
            });
            setPhoneValue('');
            setSelectedService('Services');

            // Reset button text after 3 seconds
            setTimeout(() => {
                setButtonText('Send requests');
            }, 3000);

        } catch (error) {
            console.error('Error submitting form:', error);
            const errorMessage = error instanceof Error ? error.message : 'An error occurred. Please try again later.';
            alert(`Error: ${errorMessage}`);
            setButtonText('Send requests');
        } finally {
            setIsSubmitting(false);
        }
    };

    const services = [
        'Apartment cleaning',
        'House cleaning',
        'Townhouse cleaning',
        'Move in/out cleaning'
    ];

    return (
        <main>
            <Header />
            
            {/* Hero Section */}
            <div className="mil-hero-inner mil-relative" id="top">
                <img src="/img/bg.png" alt="background" className="mil-bg" style={{ top: 0 }} />
                <div className="container mil-column mil-jcb mil-h-100">
                    <div className="row mil-jcb mil-h-100">
                        <div className="col-lg-7 mil-mb-60">
                            <div className="mil-main-title mil-jcc mil-ais mil-column">
                                <div className="mil-column mil-sm-mb-0 mil-w-100">
                                    <div className="mil-aic">
                                        <div className="mil-word-frame">
                                            <svg width="89" height="89" viewBox="0 0 89 89" fill="none" xmlns="http://www.w3.org/2000/svg" className="mil-text-star" style={{ top: '-15%', right: '-15%' }}>
                                                <rect x="42.1406" y="13.0017" width="3.46874" height="62.7841" fill="#F6D62D"/>
                                                <rect x="13.0078" y="45.2607" width="3.46874" height="62.7841" transform="rotate(-90 13.0078 45.2607)" fill="#F6D62D"/>
                                                <rect x="21.5859" y="22.8096" width="3.46874" height="62.7841" transform="rotate(-45 21.5859 22.8096)" fill="#F6D62D"/>
                                                <rect x="22.8125" y="67.2046" width="3.46874" height="62.7841" transform="rotate(-135 22.8125 67.2046)" fill="#F6D62D"/>
                                            </svg>
                                            <h1 className="mil-fs-100 mil-sm-fs-72 mil-lh-110">Let&apos;s get in</h1>
                                        </div>
                                    </div>
                                    <div className="mil-word-frame mil-mb-40">
                                        <h1 className="mil-fs-100 mil-sm-fs-72 mil-lh-110">
                                            <img src="/img/hero-img.jpg" alt="image" className="mil-text-image mil-long" /> touch
                                        </h1>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mil-column col-lg-5 mil-jcb mil-aie mil-sm-ais mil-mb-60">
                            <div className="mil-circle-text-position">
                                <RotatingCircleText />
                                <ScrollDownButton />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Write to us Section */}
            <div className="mil-p-0-15" id="scroll">
                <div className="container">
                    <div className="mil-section-title mil-mb-f mil-up">
                        <h2 className="mil-fs-36">Write to us</h2>
                        <div className="mil-dots"></div>
                        <b className="mil-fs-24">01</b>
                    </div>
                    <div className="row">
                        <div className="col-lg-6 mil-mb-15 mil-up">
                            <div className="mil-hero-form-frame mil-bg-m-4 mil-br-md">
                                <div className="mil-aic mil-column">
                                    <h3 className="mil-fs-32 mil-tac mil-lh-140 mil-mb-60">We accept your requests <br />24 hours a day, 7 days a week</h3>
                                </div>
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-6 mil-mb-15">
                                            <div className="mil-input-frame">
                                                <input 
                                                    type="text" 
                                                    id="user-name" 
                                                    name="name" 
                                                    placeholder="Name" 
                                                    className="mil-br-md mil-bg-m-3" 
                                                    autoComplete="name"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                />
                                                <i className="far fa-user mil-a-2"></i>
                                            </div>
                                        </div>
                                        <div className="col-6 mil-mb-15">
                                            <div className="mil-input-frame">
                                                <input 
                                                    type="email" 
                                                    id="user-email" 
                                                    name="email" 
                                                    placeholder="Email" 
                                                    className="mil-br-md mil-bg-m-3" 
                                                    autoComplete="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                />
                                                <i className="far fa-at mil-a-2"></i>
                                            </div>
                                        </div>
                                        <div className="col-md-6 mil-mb-15">
                                            <div className="mil-input-frame">
                                                <input 
                                                    type="tel" 
                                                    id="user-phone" 
                                                    name="user-tel" 
                                                    className="mil-phone-input mil-br-md mil-bg-m-3" 
                                                    placeholder="+1 (___) ___-__-__" 
                                                    autoComplete="tel"
                                                    inputMode="numeric"
                                                    value={phoneValue}
                                                    onChange={handlePhoneChange}
                                                    onPaste={handlePhonePaste}
                                                    maxLength={17}
                                                />
                                                <i className="far fa-solid fa-phone mil-a-2"></i>
                                            </div>
                                        </div>
                                        <div className="col-md-6 mil-mb-15">
                                            <div 
                                                ref={selectRef}
                                                className={`mil-input-frame mil-custom-select ${isSelectOpen ? 'mil-active' : ''}`}
                                            >
                                                <div 
                                                    className="mil-select-button mil-br-md mil-bg-m-3 mil-m-1"
                                                    onClick={() => setIsSelectOpen(!isSelectOpen)}
                                                    role="button"
                                                    aria-haspopup="listbox"
                                                    aria-expanded={isSelectOpen}
                                                >
                                                    <span className={`mil-selected-value ${selectedService !== 'Services' ? 'mil-selected' : ''}`}>
                                                        {selectedService}
                                                    </span>
                                                </div>
                                                <ul className="mil-select-dropdown mil-br-md">
                                                    {services.map((service, index) => (
                                                        <li key={index}>
                                                            <input 
                                                                type="radio" 
                                                                id={`option${index + 1}`} 
                                                                name="select" 
                                                                value={service}
                                                                checked={selectedService === service}
                                                                onChange={() => handleServiceSelect(service)}
                                                            />
                                                            <label htmlFor={`option${index + 1}`}>{service}</label>
                                                        </li>
                                                    ))}
                                                </ul>
                                                <i className="fa-solid fa-chevron-down mil-a-2"></i>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 mil-mb-30">
                                            <div className="mil-input-frame mil-type-2">
                                                <textarea 
                                                    id="message" 
                                                    name="message" 
                                                    placeholder="Enter your message" 
                                                    className="mil-br-md mil-bg-m-3" 
                                                    autoComplete="off"
                                                    value={formData.message}
                                                    onChange={handleInputChange}
                                                    style={{ resize: 'none' }}
                                                ></textarea>
                                                <i className="far fa-comment-alt mil-a-2"></i>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 mil-aic">
                                            <p className="mil-fs-14 mil-m-2">By clicking the send button, you agree to the rules for processing personal data</p>
                                            <button 
                                                className="mil-btn mil-bg-a-1 mil-br-xl mil-hover-bri-105 mil-hover-scale mil-ml-60 mil-sm-ml-30" 
                                                type="submit"
                                                disabled={isSubmitting}
                                                style={{ cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                                            >
                                                {buttonText}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-6 mil-mb-15 mil-up">
                            <AppleMap 
                                latitude={49.227972} 
                                longitude={-123.002722} 
                                title="QleanMe Location"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact info Section */}
            <div className="mil-p-0-f">
                <div className="container">
                    <div className="mil-section-title mil-mb-f mil-up">
                        <h2 className="mil-fs-36">Contact info</h2>
                        <div className="mil-dots"></div>
                        <b className="mil-fs-24">02</b>
                    </div>
                    <div className="mil-features mil-bg-m-4 mil-br-md mil-up">
                        <div className="row">
                            <div className="col-lg-4 mil-tac mil-mb-60">
                                <img src="/img/addons/RegularCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Write</h3>
                                <span className="prose"><a href="mailto:support@qlean.me" className="mil-fs-18 mil-mb-5 mil-tdn">support@qlean.me</a></span>
                                <p className="mil-fs-15 mil-italic">anytime, 24/7</p>
                            </div>
                            <div className="col-lg-4 mil-tac mil-mb-60">
                                <img src="/img/addons/DeepCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Chat</h3>
                                <span className="prose">
                                    <a 
                                        href="#" 
                                        className="mil-fs-18 mil-mb-5 mil-tdn mil-hover-a-1"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            // Try to open Tawk.to chat via API if available
                                            if (typeof window !== 'undefined' && (window as any).Tawk_API) {
                                                (window as any).Tawk_API.maximize();
                                            } else {
                                                // Fallback: open chat URL in new window
                                                window.open('https://tawk.to/chat/69178ac2d46f6219570f8a93/1ja1vc20j', '_blank');
                                            }
                                        }}
                                    >
                                        Open Support Chat
                                    </a>
                                </span>
                                <p className="mil-fs-15 mil-italic">8AM - 8PM, PST</p>
                            </div>
                            <div className="col-lg-4 mil-tac mil-mb-60">
                                <img src="/img/addons/PetsCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Come</h3>
                                <p className="mil-fs-18 mil-lh-160">6060 Silver Drive, Burnaby, BC V5H 0H5</p>
                                <p className="mil-fs-15 mil-italic">by appointment only</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
