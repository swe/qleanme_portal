'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import Image from 'next/image';

interface VerificationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onPhoneSubmit: (phone: string) => Promise<void>;
    onVerify: (code: string) => Promise<{ userExists?: boolean }>;
}

type Step = 'phone' | 'verification' | 'app-download';

export default function VerificationModal({ isOpen, onClose, onPhoneSubmit, onVerify }: VerificationModalProps) {
    const [step, setStep] = useState<Step>('phone');
    const [phoneValue, setPhoneValue] = useState<string>("");
    const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isResending, setIsResending] = useState<boolean>(false);
    const phoneInputRef = useRef<HTMLInputElement>(null);
    const codeInputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const totalSteps = 3;
    const currentStep = step === 'phone' ? 1 : step === 'verification' ? 2 : 3;

    // Форматирование телефона в формат +1 (XXX) XXX-XXXX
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

    // Сброс при закрытии
    useEffect(() => {
        if (!isOpen) {
            setStep('phone');
            setPhoneValue("");
            setCode(['', '', '', '', '', '']);
            setIsLoading(false);
            setIsResending(false);
        }
    }, [isOpen]);

    // Автофокус при переключении шагов
    useEffect(() => {
        if (isOpen) {
            if (step === 'phone' && phoneInputRef.current) {
                setTimeout(() => {
                    phoneInputRef.current?.focus();
                }, 100);
            } else if (step === 'verification' && codeInputRefs.current[0]) {
                setTimeout(() => {
                    codeInputRefs.current[0]?.focus();
                }, 100);
            }
        }
    }, [isOpen, step]);

    // Сброс кода при переключении назад
    const handleBack = useCallback(() => {
        setCode(['', '', '', '', '', '']);
        setStep('phone');
    }, []);

    // Предотвращение закрытия при клике на само окно
    const handleWindowClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
    }, []);

    // Закрытие при клике на backdrop
    const handleBackdropClick = useCallback(() => {
        if (!isLoading && !isResending) {
            onClose();
        }
    }, [onClose, isLoading, isResending]);

    // Обработка ввода телефона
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

    // Отправка телефона
    const handlePhoneSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        
        const digits = phoneValue.replace(/\D/g, "").replace(/^1/, "");
        if (digits.length < 10) {
            alert('Please enter a valid phone number');
            return;
        }

        setIsLoading(true);
        try {
            await onPhoneSubmit(phoneValue);
            setStep('verification');
            setCode(['', '', '', '', '', '']); // Сбрасываем код
        } catch (error) {
            console.error('Phone submission error:', error);
        } finally {
            setIsLoading(false);
        }
    }, [phoneValue, onPhoneSubmit]);

    // Повторная отправка кода
    const handleResendCode = useCallback(async () => {
        setIsResending(true);
        try {
            await onPhoneSubmit(phoneValue);
            setCode(['', '', '', '', '', '']); // Сбрасываем код
            // Фокус на первое поле
            setTimeout(() => {
                codeInputRefs.current[0]?.focus();
            }, 100);
        } catch (error) {
            console.error('Resend code error:', error);
        } finally {
            setIsResending(false);
        }
    }, [phoneValue, onPhoneSubmit]);

    // Обработка ввода кода
    const handleCodeInputChange = useCallback((index: number, value: string) => {
        const digit = value.replace(/\D/g, '').slice(-1);
        if (digit) {
            const newCode = [...code];
            newCode[index] = digit;
            setCode(newCode);

            if (index < 5 && codeInputRefs.current[index + 1]) {
                codeInputRefs.current[index + 1]?.focus();
            }
        } else {
            const newCode = [...code];
            newCode[index] = '';
            setCode(newCode);
        }
    }, [code]);

    const handleCodeKeyDown = useCallback((index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !code[index] && index > 0) {
            codeInputRefs.current[index - 1]?.focus();
        } else if (e.key === 'ArrowLeft' && index > 0) {
            codeInputRefs.current[index - 1]?.focus();
        } else if (e.key === 'ArrowRight' && index < 5) {
            codeInputRefs.current[index + 1]?.focus();
        }
    }, [code]);

    const handleCodePaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        if (pastedData) {
            const newCode = ['', '', '', '', '', ''];
            for (let i = 0; i < pastedData.length && i < 6; i++) {
                newCode[i] = pastedData[i];
            }
            setCode(newCode);
            const nextIndex = Math.min(pastedData.length, 5);
            setTimeout(() => {
                codeInputRefs.current[nextIndex]?.focus();
            }, 0);
        }
    }, []);

    // Отправка кода верификации
    const handleCodeSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        const fullCode = code.join('');
        if (fullCode.length === 6) {
            setIsLoading(true);
            try {
                const result = await onVerify(fullCode);
                // If user already exists, show app download step
                if (result?.userExists) {
                    setIsLoading(false);
                    setStep('app-download');
                }
                // Otherwise, the parent component will handle the success (e.g., proceed to checkout)
                // Don't reset loading here - let parent handle it
            } catch (error) {
                console.error('Verification error:', error);
                setIsLoading(false);
            }
        }
    }, [code, onVerify]);

    const digits = phoneValue.replace(/\D/g, "").replace(/^1/, "");
    const isPhoneValid = digits.length === 10;
    const isCodeValid = code.every(digit => digit !== '') && code.join('').length === 6;

    return (
        <div 
            className={`mil-verification-modal ${isOpen ? 'mil-active' : ''}`}
            onClick={handleBackdropClick}
        >
            <div className="mil-verification-modal-container">
                <i 
                    className="fa-solid fa-xmark mil-close-popup" 
                    onClick={(e) => {
                        e.stopPropagation();
                        if (!isLoading && !isResending) {
                            onClose();
                        }
                    }}
                ></i>
                <div 
                    className="mil-verification-modal-window"
                    onClick={handleWindowClick}
                >
                    <div className="mil-verification-modal-content">
                        {/* Phone Step */}
                        {step === 'phone' && (
                            <>
                                <h3 className="mil-fs-32 mil-mb-40">Enter Your Phone Number</h3>
                                <p className="mil-fs-18 mil-mb-30 mil-opacity-7">
                                    We'll send you a verification code to confirm your phone number
                                </p>
                                <form onSubmit={handlePhoneSubmit}>
                                    <div className="mil-phone-input-wrapper">
                                        <div className="mil-mb-40">
                                            <input
                                                ref={phoneInputRef}
                                                type="tel"
                                                className="mil-phone-input-field"
                                                placeholder="+1 (___) ___-____"
                                                value={phoneValue}
                                                onChange={handlePhoneChange}
                                                onPaste={handlePhonePaste}
                                                maxLength={17}
                                                autoComplete="tel"
                                                disabled={isLoading}
                                                required
                                            />
                                            <i className="far fa-solid fa-phone mil-phone-icon"></i>
                                        </div>
                                    </div>
                                    <button
                                        className={`mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105 mil-hover-scale ${!isPhoneValid || isLoading ? 'mil-disabled' : ''}`}
                                        type="submit"
                                        disabled={!isPhoneValid || isLoading}
                                    >
                                        {isLoading ? (
                                            <>
                                                <span>Sending...</span>
                                                <i className="fa-solid fa-spinner fa-spin mil-bg-m-1 mil-a-1"></i>
                                            </>
                                        ) : (
                                            <>
                                                Continue
                                                <i className="far fa-solid fa-arrow-right mil-bg-m-1 mil-a-1"></i>
                                            </>
                                        )}
                                    </button>
                                </form>
                            </>
                        )}

                        {/* Verification Step */}
                        {step === 'verification' && (
                            <>
                                <h3 className="mil-fs-32 mil-mb-40">Enter Verification Code</h3>
                                <p className="mil-fs-18 mil-mb-40 mil-opacity-7">
                                    Please enter the 6-digit code sent to your phone
                                </p>
                                <form onSubmit={handleCodeSubmit}>
                                    <div className="mil-code-inputs-container mil-mb-40">
                                        {code.map((digit, index) => (
                                            <input
                                                key={index}
                                                ref={(el) => {
                                                    codeInputRefs.current[index] = el;
                                                }}
                                                type="text"
                                                inputMode="numeric"
                                                maxLength={1}
                                                className="mil-code-input"
                                                value={digit}
                                                onChange={(e) => handleCodeInputChange(index, e.target.value)}
                                                onKeyDown={(e) => handleCodeKeyDown(index, e)}
                                                onPaste={index === 0 ? handleCodePaste : undefined}
                                                autoComplete="off"
                                                disabled={isLoading}
                                            />
                                        ))}
                                    </div>
                                    <div className="mil-resend-code-container mil-mb-40">
                                        <button
                                            type="button"
                                            className="mil-mt-20 mil-resend-code-link"
                                            onClick={handleResendCode}
                                            disabled={isResending || isLoading}
                                        >
                                            {isResending ? (
                                                <>
                                                    <i className="fa-solid fa-spinner fa-spin"></i>
                                                    <span>Sending...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <i className="fa-solid fa-redo"></i>
                                                    <span>Resend code</span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                    <div className="mil-verification-actions">
                                        <button
                                            type="button"
                                            className="mil-btn mil-bg-m-2 mil-icon-btn mil-br-xl mil-hover-bri-105 mil-hover-scale mil-back-btn"
                                            onClick={handleBack}
                                            disabled={isLoading || isResending}
                                        >
                                            <i className="far fa-solid fa-arrow-left mil-bg-m-1 mil-a-1"></i>
                                            <span>Back</span>
                                        </button>
                                        <button
                                            className={`mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105 mil-hover-scale ${!isCodeValid || isLoading ? 'mil-disabled' : ''}`}
                                            type="submit"
                                            disabled={!isCodeValid || isLoading}
                                        >
                                            {isLoading ? (
                                                <>
                                                    <span>Processing...</span>
                                                    <i className="fa-solid fa-spinner fa-spin mil-bg-m-1 mil-a-1"></i>
                                                </>
                                            ) : (
                                                <>
                                                    Continue
                                                    <i className="far fa-solid fa-arrow-right mil-bg-m-1 mil-a-1"></i>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </>
                        )}

                        {/* App Download Step */}
                        {step === 'app-download' && (
                            <>
                                <h3 className="mil-fs-32 mil-mb-40">Download Our App</h3>
                                <p className="mil-fs-18 mil-mb-30 mil-opacity-7" style={{ textAlign: 'center', lineHeight: '1.6' }}>
                                    We apologize, but we only allow the first order to be placed through our website. 
                                    To create additional orders, please download our mobile app.
                                </p>
                                <div style={{ 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    gap: '1.5rem',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginTop: '2rem',
                                    marginBottom: '2rem'
                                }}>
                                    <a 
                                        href="#" 
                                        onClick={(e) => e.preventDefault()}
                                        style={{ display: 'inline-block' }}
                                    >
                                        <Image
                                            src="/img/GooglePlay.svg"
                                            alt="Download on Google Play"
                                            width={180}
                                            height={60}
                                            style={{ height: 'auto', maxWidth: '100%' }}
                                        />
                                    </a>
                                    <a 
                                        href="#" 
                                        onClick={(e) => e.preventDefault()}
                                        style={{ display: 'inline-block' }}
                                    >
                                        <Image
                                            src="/img/AppStore.svg"
                                            alt="Download on App Store"
                                            width={180}
                                            height={60}
                                            style={{ height: 'auto', maxWidth: '100%' }}
                                        />
                                    </a>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

