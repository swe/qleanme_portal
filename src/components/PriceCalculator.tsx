
"use client";

import { useMemo, useState, useEffect } from 'react';
import Image from 'next/image';
import PriceInfoModal from './PriceInfoModal';
import VerificationModal from './VerificationModal';

type PropertyType = 'apartment' | 'house' | 'townhouse';

type CleaningId = 'regular' | 'deep' | 'move';

type CleaningOption = {
    id: CleaningId;
    label: string;
    data: Record<PropertyType, number>;
};

const CLEANINGS: CleaningOption[] = [
    { id: 'regular', label: 'Regular cleaning', data: { apartment: 90, house: 120, townhouse: 110 } },
    { id: 'deep', label: 'Deep cleaning', data: { apartment: 120, house: 150, townhouse: 140 } },
    { id: 'move', label: 'Move in/out cleaning', data: { apartment: 150, house: 180, townhouse: 170 } },
];

type Addon = {
    id: string;
    label: string;
    price: number;
    unavailable?: boolean; // greyed out and disabled
    included?: boolean; // always on and marked as already included
};

// Business-defined addons
const ADDONS: Addon[] = [
    // Included by default
    { id: 'floor-mopping', label: 'Floor washing and mopping', price: 0, included: true },
    { id: 'dusting', label: 'Dusting surfaces', price: 0, included: true },
    { id: 'trash', label: 'Trash removal', price: 0, included: true },
    { id: 'bathroom-sanitizing', label: 'Bathroom sanitizing', price: 0, included: true },
    // Paid extras
    { id: 'carpet', label: 'Carpet shampoo', price: 45, unavailable: true },
    { id: 'windows', label: 'Window cleaning', price: 37.5 }, // 30 * 1.25
    { id: 'appliances', label: 'Appliance interior cleaning', price: 31.25 }, // 25 * 1.25
    { id: 'pet', label: 'Pet cleanup services', price: 25 }, // 20 * 1.25
];

export default function PriceCalculator() {
    const [isSelectOpen, setIsSelectOpen] = useState(false);
    const [isPropertyTypeOpen, setIsPropertyTypeOpen] = useState(false);
    const [cleaning, setCleaning] = useState<CleaningId>('regular');
    const [propertyType, setPropertyType] = useState<PropertyType>('apartment');
    const [area, setArea] = useState<number>(900);
    const [bedrooms, setBedrooms] = useState<number>(1);
    const [bathrooms, setBathrooms] = useState<number>(1);
    const [otherRooms, setOtherRooms] = useState<number>(0);
    const [serviceAddress, setServiceAddress] = useState<string>("");
    const [serviceDate, setServiceDate] = useState<string>("");
    const [serviceTime, setServiceTime] = useState<string>("");
    const [isDateOpen, setIsDateOpen] = useState<boolean>(false);
    const [isTimeOpen, setIsTimeOpen] = useState<boolean>(false);
    const [isAirbnb, setIsAirbnb] = useState<boolean>(false);
    const [isPriceInfoModalOpen, setIsPriceInfoModalOpen] = useState<boolean>(false);
    const [isVerificationModalOpen, setIsVerificationModalOpen] = useState<boolean>(false);
    const [userPhone, setUserPhone] = useState<string>("");
    const [viewMonth, setViewMonth] = useState<Date>(() => {
        const d = new Date();
        d.setDate(1);
        d.setHours(0,0,0,0);
        return d;
    });

    const maxDate = useMemo(() => {
        const d = new Date();
        d.setDate(d.getDate() + 90);
        d.setHours(0,0,0,0);
        return d;
    }, []);

    const today = useMemo(() => {
        const d = new Date();
        d.setHours(0,0,0,0);
        return d;
    }, []);

    const daysGrid = useMemo(() => {
        // Build a 6x7 grid for the current viewMonth
        const firstDay = new Date(viewMonth);
        const startWeekday = (firstDay.getDay() + 6) % 7; // make Monday=0
        const gridStart = new Date(firstDay);
        gridStart.setDate(1 - startWeekday);
        const cells: Array<{ date: Date; inMonth: boolean; disabled: boolean }>=[];
        for (let i=0;i<42;i++){
            const d = new Date(gridStart);
            d.setDate(gridStart.getDate()+i);
            d.setHours(0,0,0,0);
            const inMonth = d.getMonth() === viewMonth.getMonth();
            const disabled = d < today || d > maxDate;
            cells.push({ date: d, inMonth, disabled });
        }
        return cells;
    }, [viewMonth, today, maxDate]);

    const timeSlots = useMemo(() => {
        const slots: string[] = [];
        for (let h=7; h<=21; h++) { // Changed from 22 to 21 (9PM max)
            const period = h >= 12 ? 'PM' : 'AM';
            const displayHour = h > 12 ? h - 12 : h === 0 ? 12 : h;
            slots.push(`${displayHour}:00 ${period}`);
        }
        return slots;
    }, []);
    const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({});

    // Auto-set area based on bedrooms and bathrooms configuration
    useEffect(() => {
        if (bedrooms === 1 && bathrooms === 1) {
            setArea(550);
        } else if (bedrooms === 2 && bathrooms === 1) {
            setArea(700);
        } else if (bedrooms === 2 && bathrooms === 2) {
            setArea(850);
        } else if (bedrooms === 3 && bathrooms === 2) {
            setArea(950);
        } else if (bedrooms >= 4) {
            setArea(1200);
        }
        // For other combinations, keep current area value (no change)
    }, [bedrooms, bathrooms]);

    const selectedCleaning = useMemo(
        () => CLEANINGS.find(c => c.id === cleaning)!,
        [cleaning]
    );

    // Get preset area based on bedrooms and bathrooms configuration
    const getPresetArea = useMemo(() => {
        if (bedrooms === 1 && bathrooms === 1) {
            return 550;
        } else if (bedrooms === 2 && bathrooms === 1) {
            return 700;
        } else if (bedrooms === 2 && bathrooms === 2) {
            return 850;
        } else if (bedrooms === 3 && bathrooms === 2) {
            return 950;
        } else if (bedrooms >= 4) {
            return 1200;
        }
        return 550; // Default fallback
    }, [bedrooms, bathrooms]);

    // Hourly rates by property type
    const hourlyRates: Record<PropertyType, number> = {
        apartment: 30,
        house: 36,
        townhouse: 34,
    };

    // Calculate estimated work hours based on parameters
    const estimatedHours = useMemo(() => {
        // Base hours depending on cleaning type
        const baseHoursByCleaning: Record<CleaningId, number> = {
            regular: 2,
            deep: 3,
            move: 4,
        };
        
        let hours = baseHoursByCleaning[cleaning];
        
        // Add hours based on area (sqm)
        const areaSqm = area / 10.7639;
        if (areaSqm > 30) {
            hours += (areaSqm - 30) / 10; // 0.1 hour per additional sqm
        }
        
        // Add hours for additional rooms
        hours += (Math.max(1, bedrooms) - 1) * 0.5; // 0.5 hour per additional bedroom
        hours += (Math.max(1, bathrooms) - 1) * 0.3; // 0.3 hour per additional bathroom
        hours += Math.max(0, otherRooms) * 0.4; // 0.4 hour per other room
        
        return Math.max(1, hours); // Minimum 1 hour
    }, [cleaning, area, bedrooms, bathrooms, otherRooms]);

    const totalPrice = useMemo(() => {
        // New formula for Regular cleaning
        if (cleaning === 'regular') {
            const r1 = bedrooms; // количество спален (минимум 1)
            const r2 = bathrooms; // количество ванных (минимум 1)
            const r3 = Math.max(0, otherRooms); // количество other rooms (минимум 0)
            
            // Calculate a: дополнительные блоки по 50 sqft
            let a = 0;
            if (area > getPresetArea) {
                const difference = area - getPresetArea;
                // Округляем вниз до ближайшего кратного 50
                const roundedDifference = Math.floor(difference / 50) * 50;
                a = roundedDifference / 50;
            }
            
            let price: number;
            
            if (propertyType === 'townhouse') {
                // Formula for Townhouse: Price = r1*35 + r2*35 + r3*15 + 10*a
                price = r1 * 35 + r2 * 35 + r3 * 15 + 10 * a;
            } else if (propertyType === 'apartment' || propertyType === 'house') {
                // Check if Airbnb is selected
                if (isAirbnb && r2 > 1) {
                    // Formula for Airbnb with more than 1 bathroom: r1*30 + (r2-1)*30 + r3*15 + 10*a
                    price = r1 * 30 + (r2 - 1) * 30 + r3 * 15 + 10 * a;
                } else {
                    // Formula for Apartment/House (or Airbnb with 1 bathroom): Price = r1*30 + r2*30 + r3*15 + 10*a
                    price = r1 * 30 + r2 * 30 + r3 * 15 + 10 * a;
                }
            } else {
                // Fallback to old calculation
                const hourlyRate = hourlyRates[propertyType];
                const basePrice = estimatedHours * hourlyRate;
                price = basePrice;
            }
            
            // Apply multipliers based on additional services
            const hasPet = selectedAddons['pet'];
            const hasAppliances = selectedAddons['appliances'];
            const hasWindows = selectedAddons['windows'];
            
            const selectedCount = [hasPet, hasAppliances, hasWindows].filter(Boolean).length;
            
            if (selectedCount === 0) {
                return price.toFixed(2);
            } else if (selectedCount === 3) {
                return (price * 1.5).toFixed(2);
            } else if (selectedCount === 1) {
                return (price * 1.2).toFixed(2);
            } else if (selectedCount === 2) {
                return (price * 1.4).toFixed(2);
            }
            
            return price.toFixed(2);
        }
        
        // Old calculation for other cases
        // Calculate base price: hours * hourly rate
        const hourlyRate = hourlyRates[propertyType];
        const basePrice = estimatedHours * hourlyRate;
        
        // Apply multipliers based on additional services
        if (cleaning !== 'move') {
            // Count selected additional services (pet, appliances, windows only)
            const hasPet = selectedAddons['pet'];
            const hasAppliances = selectedAddons['appliances'];
            const hasWindows = selectedAddons['windows'];
            
            const selectedCount = [hasPet, hasAppliances, hasWindows].filter(Boolean).length;
            
            if (selectedCount === 0) {
                // No additional services: base price only
                return basePrice.toFixed(2);
            } else if (selectedCount === 3) {
                // All three services together: x1.5
                return (basePrice * 1.5).toFixed(2);
            } else if (selectedCount === 1) {
                // One service: x1.2
                return (basePrice * 1.2).toFixed(2);
            } else if (selectedCount === 2) {
                // Two services: x1.2 + x1.2 - base = x1.4
                return (basePrice * 1.4).toFixed(2);
            }
        }
        
        return basePrice.toFixed(2);
    }, [cleaning, propertyType, bedrooms, bathrooms, otherRooms, area, getPresetArea, selectedAddons, estimatedHours, isAirbnb]);

    const toggleAddon = (id: string) => {
        setSelectedAddons(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleOrderServices = (e: React.FormEvent) => {
        e.preventDefault();
        setIsVerificationModalOpen(true);
    };

    const handlePhoneSubmit = async (phone: string) => {
        try {
            setUserPhone(phone);
            
            // Отправляем код верификации
            const response = await fetch('/api/verification/send-code', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ phone }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to send verification code');
            }
            
            // В режиме разработки показываем код в консоли (если API вернул код)
            if (data.code) {
                console.log('Verification code:', data.code);
            }
        } catch (error) {
            console.error('Error sending verification code:', error);
            alert(error instanceof Error ? error.message : 'Failed to send verification code. Please try again.');
            throw error;
        }
    };

    const handleVerifyCode = async (code: string) => {
        try {
            // Проверяем код верификации
            const verifyResponse = await fetch('/api/verification/verify-code', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    phone: userPhone,
                    code: code 
                }),
            });

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok) {
                throw new Error(verifyData.error || 'Invalid verification code');
            }

            // Собираем данные заказа
            const orderData = {
                cleaning: cleaningLabel,
                propertyType: propertyType === 'apartment' ? 'Apartment' : propertyType === 'house' ? 'House' : 'Townhouse',
                area: area,
                bedrooms: bedrooms,
                bathrooms: bathrooms,
                otherRooms: otherRooms,
                serviceAddress: serviceAddress,
                serviceDate: serviceDate,
                serviceTime: serviceTime,
                isAirbnb: isAirbnb,
                selectedAddons: Object.keys(selectedAddons).filter(key => selectedAddons[key]),
                totalPrice: totalPrice,
                phone: userPhone,
                description: `${cleaningLabel} - ${propertyType === 'apartment' ? 'Apartment' : propertyType === 'house' ? 'House' : 'Townhouse'} (${area} sqft, ${bedrooms} bed, ${bathrooms} bath)`,
            };

            // Создаем Stripe Checkout Session
            const response = await fetch('/api/stripe/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    amount: parseFloat(totalPrice),
                    currency: 'cad',
                    orderData: orderData,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to create checkout session');
            }

            // Закрываем модальное окно верификации
            setIsVerificationModalOpen(false);

            // Перенаправляем на Stripe Checkout
            if (data.url) {
                window.location.href = data.url;
            } else {
                throw new Error('No checkout URL received');
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert(error instanceof Error ? error.message : 'Failed to proceed to payment. Please try again.');
            setIsVerificationModalOpen(false);
            throw error;
        }
    };

    const cleaningLabel = selectedCleaning.label;

    return (
        <section className="mil-p-0-15 mil-relative">
            <div className="container mil-p-0-f">
                <div className="mil-section-title mil-mb-f">
                    <h2 className="mil-fs-36">Price Calculator</h2>
                    <div className="mil-dots"></div>
                    <b className="mil-fs-24">03</b>
                </div>

                {/* Mobile alternative - app download */}
                <div className="mil-mobile-app-download">
                    <div style={{ 
                        textAlign: 'center', 
                        padding: '4rem 2rem',
                        backgroundColor: '#f3f4f6',
                        borderRadius: '1rem',
                        marginBottom: '2rem'
                    }}>
                        <p style={{ 
                            fontSize: '18px', 
                            lineHeight: '1.6', 
                            color: '#323842',
                            marginBottom: '2rem'
                        }}>
                            We apologize, but the price calculator is not available on mobile devices. 
                            For your convenience, we invite you to download our mobile app to calculate prices and order services on the go.
                        </p>
                        <div style={{ 
                            display: 'flex', 
                            flexDirection: 'column', 
                            gap: '1.5rem',
                            alignItems: 'center',
                            justifyContent: 'center'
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
                    </div>
                </div>

                <div className="mil-calculator">
                    <form onSubmit={handleOrderServices}>
                        <div className="row mil-aic mil-jcb mil-mb-15">
                            <div className="col-12 col-md-3 mil-sm-mb-15">
                                <div className={`mil-input-frame mil-custom-select ${isSelectOpen ? 'mil-active' : ''}`}>
                                    <div
                                        className="mil-select-button mil-br-md mil-bg-m-4"
                                        onClick={() => {
                                            setIsSelectOpen(v => !v);
                                            setIsPropertyTypeOpen(false);
                                            setIsDateOpen(false);
                                            setIsTimeOpen(false);
                                        }}
                                        role="button"
                                        aria-haspopup="listbox"
                                        aria-expanded={isSelectOpen}
                                    >
                                        <span className="mil-selected-value mil-fs-18 mil-fw-600 mil-m-1">{cleaningLabel}</span>
                                    </div>
                                    <ul className="mil-select-dropdown mil-cleaning-type mil-br-md" role="listbox">
                                        {CLEANINGS.map(opt => (
                                            <li key={opt.id}>
                                                <label className="mil-fs-16 mil-cleaning-type-label">
                                                    <input
                                                        type="radio"
                                                        name="cleaning"
                                                        checked={cleaning === opt.id}
                                                        onChange={() => { setCleaning(opt.id); setIsSelectOpen(false); }}
                                                    />
                                                    <span>{opt.label}</span>
                                                </label>
                                            </li>
                                        ))}
                                    </ul>
                                    <i className="fa-solid fa-chevron-down mil-a-2"></i>
                                </div>
                            </div>
                            <div className="col-12 col-md-3 mil-sm-mb-15">
                {/* Date dropdown */}
                <div className={`mil-input-frame mil-custom-select mil-small-select ${isDateOpen ? 'mil-active' : ''}`}>
                    <div 
                        className="mil-select-button mil-br-md mil-bg-m-4" 
                        onClick={() => {
                            setIsDateOpen(v => !v);
                            setIsTimeOpen(false);
                            setIsSelectOpen(false);
                            setIsPropertyTypeOpen(false);
                        }}
                    >
                        <span className="mil-selected-value mil-fs-18 mil-fw-600 mil-m-1">
                            {serviceDate ? serviceDate : 'Select date'}
                        </span>
                    </div>
                    <ul className="mil-select-dropdown dropdown-date mil-br-md">
                        <li>
                            <div className="mil-date-picker-header">
                                <div className="mil-date-picker-nav">
                                    <button 
                                        type="button"
                                        style={{ height: '10px', width: '10px', padding: '5px' }}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            const prev = new Date(viewMonth);
                                            prev.setDate(1);
                                            prev.setMonth(prev.getMonth() - 1);
                                            
                                            // Проверяем, что предыдущий месяц не раньше текущего
                                            const todayFirstDay = new Date(today.getFullYear(), today.getMonth(), 1);
                                            
                                            if (prev >= todayFirstDay) {
                                                setViewMonth(prev);
                                            }
                                        }}
                                    >
                                        <i className="fa-solid fa-chevron-left"></i>
                                    </button>
                                    <span>
                                        {viewMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
                                    </span>
                                    <button 
                                        type="button"
                                        style={{ marginRight: '10px', height: '10px', width: '10px', padding: '5px'  }}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            const next = new Date(viewMonth);
                                            next.setDate(1);
                                            next.setMonth(next.getMonth() + 1);
                                            
                                            // Проверяем, что следующий месяц не позже максимальной даты
                                            const maxDateFirstDay = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1);
                                            
                                            if (next <= maxDateFirstDay) {
                                                setViewMonth(next);
                                            }
                                        }}
                                    >
                                        <i className="fa-solid fa-chevron-right"></i>
                                    </button>
                                </div>
                            </div>
                        </li>
                        <li>
                            <div className="mil-date-picker-weekdays">
                                {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d, idx) => (
                                    <span key={d} className={idx >= 5 ? 'mil-weekend' : ''}>
                                        {d}
                                    </span>
                                ))}
                            </div>
                            <div className="mil-date-picker-grid">
                                {daysGrid.map(({date, inMonth, disabled}) => {
                                    // Конвертируем дату в PST и форматируем
                                    const pstDate = new Date(date.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
                                    const label = `${pstDate.getFullYear()}-${String(pstDate.getMonth() + 1).padStart(2, '0')}-${String(pstDate.getDate()).padStart(2, '0')}`;
                                    
                                    // Сравниваем только даты без времени
                                    const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
                                    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
                                    const isToday = dateOnly.getTime() === todayOnly.getTime();
                                    
                                    const isSelected = serviceDate === label;
                                    
                                    return (
                                        <button
                                            key={label}
                                            type="button"
                                            disabled={!inMonth || disabled}
                                            onClick={() => { 
                                                setServiceDate(label); 
                                                setIsDateOpen(false); 
                                            }}
                                            className={`mil-date-picker-day ${
                                                !inMonth ? 'mil-out-of-month' : ''
                                            } ${isSelected ? 'mil-selected' : ''}`}
                                            style={isToday && !isSelected ? { color: '#5a8cf5' } : {}}
                                        >
                                            {date.getDate()}
                                        </button>
                                    );
                                })}
                            </div>
                        </li>
                    </ul>
                    <i className="fa-solid fa-chevron-down mil-a-2"></i>
                </div>
            </div>
            <div className="col-12 col-md-3 mil-sm-mb-15">
                {/* Time dropdown */}
                <div className={`mil-input-frame mil-custom-select ${isTimeOpen ? 'mil-active' : ''}`}>
                    <div
                        className="mil-select-button mil-br-md mil-bg-m-4"
                        onClick={()=>{
                            setIsTimeOpen(v=>!v);
                            setIsDateOpen(false);
                            setIsSelectOpen(false);
                            setIsPropertyTypeOpen(false);
                        }}
                        role="button"
                        aria-haspopup="listbox"
                        aria-expanded={isTimeOpen}
                    >
                        <span className="mil-selected-value mil-fs-18 mil-fw-600 mil-m-1">{serviceTime ? serviceTime : 'Select time'}</span>
                    </div>
                    <ul className="mil-select-dropdown mil-cleaning-type mil-br-md mil-time-picker-grid" role="listbox" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                        {timeSlots.map(t => (
                            <li key={t} style={{ textAlign: 'center' }}>
                                <label className="mil-fs-16 mil-cleaning-type-label" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                    <input
                                        type="radio"
                                        name="time-slot"
                                        checked={serviceTime===t}
                                        onChange={()=>{ setServiceTime(t); setIsTimeOpen(false); }}
                                    />
                                    <span>{t}</span>
                                </label>
                            </li>
                        ))}
                    </ul>
                    <i className="fa-solid fa-chevron-down mil-a-2"></i>
                </div>
            </div>
                            <div className="col-12 col-md-2 mil-sm-mb-15">
                                <div className={`mil-input-frame mil-custom-select ${isPropertyTypeOpen ? 'mil-active' : ''}`}>
                                    <div
                                        className="mil-select-button mil-br-md mil-bg-m-4"
                                        onClick={() => {
                                            setIsPropertyTypeOpen(v => !v);
                                            setIsSelectOpen(false);
                                            setIsDateOpen(false);
                                            setIsTimeOpen(false);
                                        }}
                                        role="button"
                                        aria-haspopup="listbox"
                                        aria-expanded={isPropertyTypeOpen}
                                    >
                                        <span className="mil-selected-value mil-fs-18 mil-fw-600 mil-m-1">
                                            {propertyType === 'apartment' ? 'Apartment' : propertyType === 'house' ? 'House' : 'Townhouse'}
                                        </span>
                                    </div>
                                    <ul className="mil-select-dropdown mil-cleaning-type mil-br-md" role="listbox">
                                        <li>
                                            <label className="mil-fs-16 mil-cleaning-type-label">
                                                <input
                                                    type="radio"
                                                    name="property"
                                                    checked={propertyType === 'apartment'}
                                                    onChange={() => { setPropertyType('apartment'); setIsPropertyTypeOpen(false); }}
                                                />
                                                <span>Apartment</span>
                                            </label>
                                        </li>
                                        <li>
                                            <label className="mil-fs-16 mil-cleaning-type-label">
                                                <input
                                                    type="radio"
                                                    name="property"
                                                    checked={propertyType === 'house'}
                                                    onChange={() => { setPropertyType('house'); setIsPropertyTypeOpen(false); }}
                                                />
                                                <span>House</span>
                                            </label>
                                        </li>
                                        <li>
                                            <label className="mil-fs-16 mil-cleaning-type-label">
                                                <input
                                                    type="radio"
                                                    name="property"
                                                    checked={propertyType === 'townhouse'}
                                                    onChange={() => { setPropertyType('townhouse'); setIsPropertyTypeOpen(false); }}
                                                />
                                                <span>Townhouse</span>
                                            </label>
                                        </li>
                                    </ul>
                                    <i className="fa-solid fa-chevron-down mil-a-2"></i>
                                </div>
                            </div>
                            <div className="col-12 col-md-1 mil-sm-mb-15">
                                <label className={`mil-service-item mil-custom-checkbox mil-airbnb-checkbox mil-br-md ${isAirbnb ? 'mil-checked' : ''}`}>
                                    <input
                                        type="checkbox"
                                        className="mil-additional-service"
                                        checked={isAirbnb}
                                        onChange={() => setIsAirbnb(v => !v)}
                                    />
                                    <span className="mil-service-name mil-fs-18"><i className="fa-brands fa-airbnb mil-airbnb-colour"></i></span>
                                </label>
                            </div>
                        </div>

                        <div className="row mil-aic mil-h-100">
                            <div className="col-12 col-md-9">
                                <div className="mil-calc-panel mil-br-md mil-mb-15">
                                    <div className="mil-aic mil-mb-30 mil-service-address-container">
                                        <label htmlFor="service-address" className="mil-m-1 mil-fw-600 mil-mr-30 mil-fs-18">Service address:</label>
                                        <input
                                            id="service-address"
                                            type="text"
                                            className="mil-input-frame mil-br-md mil-service-address-input"
                                            placeholder="Street, City, ZIP"
                                            value={serviceAddress}
                                            onChange={(e) => setServiceAddress(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="mil-calc-panel mil-br-md mil-mb-15">
                                    <div className="mil-area-slider mil-aic mil-mb-30 mil-area-slider-container">
                                        <label htmlFor="area" className="mil-m-1 mil-fw-600 mil-mr-30 mil-fs-18">Area (approx.):</label>
                                        <div className="mil-custom-range-slider mil-custom-range-slider-wrapper">
                                            <input
                                                type="range"
                                                id="area"
                                                name="area"
                                                min={380}
                                                max={1800}
                                                step={10}
                                                value={area}
                                                onChange={(e) => setArea(parseInt(e.target.value, 10))}
                                            />
                                        </div>
                                        <span id="area-value" className="mil-value mil-m-1 mil-fw-600 mil-fs-18">{area === 1800 ? '1800+' : area} sqft</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-3">
                                <div className="mil-calc-panel-2 mil-br-md mil-mb-15">
                                    <div className="mil-rooms mil-w-100">
                                        <div className="row">
                                            <div className="col-12 mil-mb-15">
                                                <div className="mil-aic mil-jcb">
                                                    <div className="mil-aic">
                                                        <i className="fa-solid fa-bed mil-a-2 mil-bed-icon"></i>
                                                        <span className="mil-m-1 mil-fw-600 mil-fs-18">Bedrooms:</span>
                                                    </div>
                                                    <div className="mil-bedrooms mil-aic">
                                                        <button type="button" className="mil-room-btn" onClick={() => setBedrooms(v => Math.max(1, v - 1))}>−</button>
                                                        <span id="bedrooms-count" className="mil-room-count">{bedrooms}</span>
                                                        <button type="button" className="mil-room-btn" onClick={() => setBedrooms(v => Math.min(10, v + 1))}>+</button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-12 mil-mb-15">
                                                <div className="mil-aic mil-jcb">
                                                    <div className="mil-aic">
                                                        <i className="fa-solid fa-toilet mil-a-2 mil-toilet-icon"></i>
                                                        <span className="mil-m-1 mil-fw-600 mil-fs-18">Bathrooms:</span>
                                                    </div>
                                                    <div className="mil-bathrooms mil-aic">
                                                        <button type="button" className="mil-room-btn" onClick={() => setBathrooms(v => Math.max(1, v - 1))}>−</button>
                                                        <span id="bathrooms-count" className="mil-room-count">{bathrooms}</span>
                                                        <button type="button" className="mil-room-btn" onClick={() => setBathrooms(v => Math.min(10, v + 1))}>+</button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-12 mil-mb-15">
                                                <div className="mil-aic mil-jcb">
                                                    <div className="mil-aic">
                                                        <i className="fa-solid fa-couch mil-a-2 mil-couch-icon"></i>
                                                        <span className="mil-m-1 mil-fw-600 mil-fs-18">Other rooms:</span>
                                                        <span
                                                            className="mil-sup-info"
                                                            title="Other enclosed rooms (e.g., den, office)."
                                                            role="button"
                                                            onClick={(e) => { e.preventDefault(); alert('Other rooms include enclosed spaces like a den or office.'); }}
                                                        >
                                                            ?
                                                        </span>
                                                    </div>
                                                    <div className="mil-aic">
                                                        <button type="button" className="mil-room-btn" onClick={() => setOtherRooms(v => Math.max(0, v - 1))}>−</button>
                                                        <span className="mil-room-count mil-room-count-spacing">{otherRooms}</span>
                                                        <button type="button" className="mil-room-btn" onClick={() => setOtherRooms(v => Math.min(10, v + 1))}>+</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {cleaning !== 'move' && (
                        <div className="row g-3 mil-mb-15">
                            {ADDONS.map(add => {
                                const isUnavailable = !!add.unavailable;
                                const isIncluded = !!add.included;
                                const isChecked = isIncluded || !!selectedAddons[add.id];
                                const classes = [
                                    'mil-service-item',
                                    'mil-custom-checkbox',
                                    'mil-br-md',
                                    isChecked ? 'mil-checked' : '',
                                    isIncluded ? 'mil-already-included' : '',
                                    isUnavailable ? 'mil-unavailable' : '',
                                ].filter(Boolean).join(' ');

                                return (
                                    <div key={add.id} className="col-12 col-sm-6 col-lg-3">
                                        <label className={classes}>
                                            <input
                                                type="checkbox"
                                                className="mil-additional-service"
                                                checked={isChecked}
                                                onChange={() => !isUnavailable && !isIncluded && toggleAddon(add.id)}
                                                disabled={isUnavailable || isIncluded}
                                            />
                                            <span className="mil-service-name mil-fs-18 mil-fw-600">{add.label}</span>
                                            <span className="mil-checkbox-checkmark" aria-hidden="true"></span>
                                        </label>
                                    </div>
                                );
                            })}
                        </div>
                        )}

                        <div className="mil-total-price mil-bg-m-4 mil-br-md">
                            <div className="row mil-jcb mil-aic">
                                <div className="col-12 col-md-6 mil-mb-30">
                                    <p className="mil-m-1">
                                        If you didn't find what you need, use the{' '}
                                        <a href="#contact" className="mil-text-link mil-a-2">contact form</a>
                                        {' '}and we'll tailor the service for you.
                                    </p>
                                </div>
                                <div className="col-12 col-md-4 mil-jcc mil-sm-jcs mil-mb-30">
                                    <div className="mil-aic">
                                        <span className="mil-price-number mil-m-1 mil-fs-18 mil-fw-600 mil-mr-15">
                                            Total price: <span className="mil-fs-36 mil-a-2">$</span> <span id="total-price" className="mil-fs-36">{totalPrice}</span>
                                        </span>
                                        <i 
                                            className="fa-solid fa-circle-question mil-br-f mil-a-2 mil-m-1" 
                                            style={{ cursor: 'pointer' }}
                                            onClick={() => setIsPriceInfoModalOpen(true)}
                                        ></i>
                                    </div>
                                </div>
                                <div className="col-12 col-md-2 mil-jce mil-sm-jcs mil-mb-30">
                                    <button type="submit" className="mil-btn mil-br-xl mil-icon-btn mil-order-cta">
                                        <span>Order Services</span>
                                        <i className="fa-solid fa-broom mil-bg-m-4 mil-a-2"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            <PriceInfoModal 
                isOpen={isPriceInfoModalOpen} 
                onClose={() => setIsPriceInfoModalOpen(false)} 
            />
            <VerificationModal 
                isOpen={isVerificationModalOpen} 
                onClose={() => {
                    setIsVerificationModalOpen(false);
                    setUserPhone("");
                }}
                onPhoneSubmit={handlePhoneSubmit}
                onVerify={handleVerifyCode}
            />
        </section>
    );
}