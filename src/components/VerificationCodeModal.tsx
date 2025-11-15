'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

interface VerificationCodeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onVerify: (code: string) => Promise<void>;
    phone?: string;
    onBack?: () => void;
    currentStep?: number;
    totalSteps?: number;
}

export default function VerificationCodeModal({ isOpen, onClose, onVerify, phone, onBack, currentStep = 2, totalSteps = 2 }: VerificationCodeModalProps) {
    const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Предотвращение закрытия при клике на само окно
    const handleWindowClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
    }, []);

    // Закрытие при клике на backdrop
    const handleBackdropClick = useCallback(() => {
        onClose();
        setCode(['', '', '', '', '', '']);
    }, [onClose]);

    // Автофокус на первое поле при открытии
    useEffect(() => {
        if (isOpen && inputRefs.current[0]) {
            setTimeout(() => {
                inputRefs.current[0]?.focus();
            }, 100);
        }
    }, [isOpen]);

    const handleInputChange = useCallback((index: number, value: string) => {
        const digit = value.replace(/\D/g, '').slice(-1); // Только последняя цифра
        if (digit) {
            const newCode = [...code];
            newCode[index] = digit;
            setCode(newCode);
            console.log('Verification code:', newCode.join(''));

            // Автоматический переход к следующему полю
            if (index < 5 && inputRefs.current[index + 1]) {
                inputRefs.current[index + 1]?.focus();
            }
        } else {
            const newCode = [...code];
            newCode[index] = '';
            setCode(newCode);
            console.log('Verification code:', newCode.join(''));
        }
    }, [code]);

    const handleKeyDown = useCallback((index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !code[index] && index > 0) {
            // Переход к предыдущему полю при удалении
            inputRefs.current[index - 1]?.focus();
        } else if (e.key === 'ArrowLeft' && index > 0) {
            inputRefs.current[index - 1]?.focus();
        } else if (e.key === 'ArrowRight' && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    }, [code]);

    const handlePaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        if (pastedData) {
            const newCode = ['', '', '', '', '', ''];
            for (let i = 0; i < pastedData.length && i < 6; i++) {
                newCode[i] = pastedData[i];
            }
            setCode(newCode);
            console.log('Verification code:', newCode.join(''));
            // Фокус на следующее пустое поле или последнее поле, если все заполнено
            const nextIndex = Math.min(pastedData.length, 5);
            setTimeout(() => {
                inputRefs.current[nextIndex]?.focus();
            }, 0);
        }
    }, []);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        const fullCode = code.join('');
        if (fullCode.length === 6) {
            console.log('Final verification code:', fullCode);
            setIsLoading(true);
            try {
                await onVerify(fullCode);
            } catch (error) {
                console.error('Verification error:', error);
                setIsLoading(false);
            }
        }
    }, [code, onVerify]);

    const isCodeValid = code.every(digit => digit !== '') && code.join('').length === 6;

    return (
        <div 
            className={`mil-verification-code-popup ${isOpen ? 'mil-active' : ''}`}
            onClick={handleBackdropClick}
        >
            <div className="mil-verification-code-container">
                <i 
                    className="fa-solid fa-xmark mil-close-popup" 
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                        setCode(['', '', '', '', '', '']);
                    }}
                ></i>
                <div 
                    className="mil-verification-code-window"
                    onClick={handleWindowClick}
                >
                    <div className="mil-verification-code-content">
                        {/* Step Indicator */}
                        <div className="mil-step-indicator mil-mb-30">
                            {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
                                <div key={step} className={`mil-step ${step === currentStep ? 'mil-active' : step < currentStep ? 'mil-completed' : ''}`}>
                                    <div className="mil-step-circle">
                                        {step < currentStep ? (
                                            <i className="fa-solid fa-check"></i>
                                        ) : (
                                            <span>{step}</span>
                                        )}
                                    </div>
                                    {step < totalSteps && <div className="mil-step-line"></div>}
                                </div>
                            ))}
                        </div>
                        <h3 className="mil-fs-32 mil-mb-30">Enter Verification Code</h3>
                        <p className="mil-fs-18 mil-mb-30 mil-opacity-7">
                            Please enter the 6-digit code sent to your phone
                        </p>
                        <form onSubmit={handleSubmit}>
                            <div className="mil-code-inputs-container mil-mb-30">
                                {code.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={(el) => {
                                            inputRefs.current[index] = el;
                                        }}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        className="mil-code-input"
                                        value={digit}
                                        onChange={(e) => handleInputChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        onPaste={index === 0 ? handlePaste : undefined}
                                        autoComplete="off"
                                    />
                                ))}
                            </div>
                            <div className="mil-verification-actions">
                                {onBack && (
                                    <button
                                        type="button"
                                        className="mil-btn mil-bg-m-2 mil-icon-btn mil-br-xl mil-hover-bri-105 mil-hover-scale mil-back-btn"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            onBack();
                                        }}
                                        disabled={isLoading}
                                    >
                                        <i className="far fa-solid fa-arrow-left mil-bg-m-1 mil-a-1"></i>
                                        <span>Back</span>
                                    </button>
                                )}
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
                    </div>
                </div>
            </div>
        </div>
    );
}

