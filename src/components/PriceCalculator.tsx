
"use client";

import { useMemo, useState, useEffect } from 'react';
import Image from 'next/image';
import PriceInfoModal from './PriceInfoModal';
import VerificationModal from './VerificationModal';

type PropertyType = 'apartment' | 'house' | 'townhouse' | null;

type CleaningId = 'regular' | 'deep' | 'move' | null;

type CleaningOption = {
    id: CleaningId;
    label: string;
    data: Record<Exclude<PropertyType, null>, number>;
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
    const [cleaning, setCleaning] = useState<CleaningId>(null);
    const [propertyType, setPropertyType] = useState<PropertyType>(null);
    const [area, setArea] = useState<number>(900);
    const [bedrooms, setBedrooms] = useState<number>(1);
    const [bathrooms, setBathrooms] = useState<number>(1);
    const [otherRooms, setOtherRooms] = useState<number>(0);
    const [serviceAddress, setServiceAddress] = useState<string>("");
    const [serviceDate, setServiceDate] = useState<string>("");
    const [serviceTime, setServiceTime] = useState<string>("");
    const [isDateOpen, setIsDateOpen] = useState<boolean>(false);
    const [isTimeOpen, setIsTimeOpen] = useState<boolean>(false);
    const [addressSuggestions, setAddressSuggestions] = useState<Array<{id: string; placeName: string; address: string; coordinates: [number, number]}>>([]);
    const [isAddressDropdownOpen, setIsAddressDropdownOpen] = useState<boolean>(false);
    const [isLoadingAddresses, setIsLoadingAddresses] = useState<boolean>(false);
    const [isAddressSelected, setIsAddressSelected] = useState<boolean>(false);
    const [showBuzzerUnit, setShowBuzzerUnit] = useState<boolean>(false);
    const [apartment, setApartment] = useState<string>("");
    const [buzzer, setBuzzer] = useState<string>("");
    const [isAirbnb, setIsAirbnb] = useState<boolean>(false);
    const [isPriceInfoModalOpen, setIsPriceInfoModalOpen] = useState<boolean>(false);
    const [isVerificationModalOpen, setIsVerificationModalOpen] = useState<boolean>(false);
    const [userPhone, setUserPhone] = useState<string>("");
    const [validationErrors, setValidationErrors] = useState<{
        cleaning?: boolean;
        propertyType?: boolean;
        serviceAddress?: boolean;
        serviceDate?: boolean;
        serviceTime?: boolean;
    }>({});
    const [showValidationMessage, setShowValidationMessage] = useState<boolean>(false);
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

    // Check if a time slot is in the past for the selected date
    const isTimeSlotPast = useMemo(() => {
        if (!serviceDate) return () => false;
        
        // Parse serviceDate (format: "YYYY-MM-DD")
        const [year, month, day] = serviceDate.split('-').map(Number);
        const selectedDate = new Date(year, month - 1, day);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        selectedDate.setHours(0, 0, 0, 0);
        
        const isToday = selectedDate.getTime() === today.getTime();
        
        if (!isToday) return () => false;
        
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        
        return (timeSlot: string): boolean => {
            // Parse time slot (e.g., "7:00 AM" or "2:00 PM")
            const match = timeSlot.match(/(\d+):00\s+(AM|PM)/);
            if (!match) return false;
            
            let hour = parseInt(match[1], 10);
            const period = match[2];
            
            // Convert to 24-hour format
            if (period === 'PM' && hour !== 12) {
                hour += 12;
            } else if (period === 'AM' && hour === 12) {
                hour = 0;
            }
            
            // Check if this time has passed
            if (hour < currentHour) return true;
            if (hour === currentHour && 0 < currentMinute) return true;
            
            return false;
        };
    }, [serviceDate]);

    // Reset selected time if it's in the past
    useEffect(() => {
        if (serviceDate && serviceTime && isTimeSlotPast(serviceTime)) {
            setServiceTime("");
        }
    }, [serviceDate, serviceTime, isTimeSlotPast]);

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

    // Fetch address suggestions from Mapbox API with debounce
    useEffect(() => {
        if (!serviceAddress || serviceAddress.trim().length < 3) {
            setAddressSuggestions([]);
            setIsAddressDropdownOpen(false);
            return;
        }

        const timeoutId = setTimeout(async () => {
            try {
                setIsLoadingAddresses(true);
                const response = await fetch(`/api/mapbox/geocoding?q=${encodeURIComponent(serviceAddress)}`);
                
                if (!response.ok) {
                    throw new Error('Failed to fetch address suggestions');
                }

                const data = await response.json();
                setAddressSuggestions(data.suggestions || []);
                setIsAddressDropdownOpen(data.suggestions && data.suggestions.length > 0);
            } catch (error) {
                console.error('Error fetching address suggestions:', error);
                setAddressSuggestions([]);
                setIsAddressDropdownOpen(false);
            } finally {
                setIsLoadingAddresses(false);
            }
        }, 300); // 300ms debounce

        return () => clearTimeout(timeoutId);
    }, [serviceAddress]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.mil-service-address-input-wrapper')) {
                setIsAddressDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle buzzer/unit panel visibility after address selection animation
    useEffect(() => {
        if (isAddressSelected) {
            // Wait for address column animation to complete (0.5s) before showing buzzer/unit panel
            const timer = setTimeout(() => {
                setShowBuzzerUnit(true);
            }, 500);
            return () => clearTimeout(timer);
        } else {
            // Hide immediately when address is deselected
            setShowBuzzerUnit(false);
        }
    }, [isAddressSelected]);

    const selectedCleaning = useMemo(
        () => cleaning ? CLEANINGS.find(c => c.id === cleaning)! : null,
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
    const hourlyRates: Record<Exclude<PropertyType, null>, number> = {
        apartment: 30,
        house: 36,
        townhouse: 34,
    };

    // Calculate estimated work hours based on parameters
    const estimatedHours = useMemo(() => {
        // Base hours depending on cleaning type
        const baseHoursByCleaning: Record<Exclude<CleaningId, null>, number> = {
            regular: 2,
            deep: 3,
            move: 4,
        };
        
        // Use 'regular' as default if cleaning is null
        const effectiveCleaning = cleaning || 'regular';
        let hours = baseHoursByCleaning[effectiveCleaning];
        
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

    // Check if selected date/time is within 72 hours from now
    const isWithin72Hours = useMemo(() => {
        if (!serviceDate || !serviceTime) return false;
        
        try {
            // Parse serviceDate (format: "YYYY-MM-DD")
            const [year, month, day] = serviceDate.split('-').map(Number);
            
            // Parse serviceTime (format: "H:00 AM/PM")
            const match = serviceTime.match(/(\d+):00\s+(AM|PM)/);
            if (!match) return false;
            
            let hour = parseInt(match[1], 10);
            const period = match[2];
            
            // Convert to 24-hour format
            if (period === 'PM' && hour !== 12) {
                hour += 12;
            } else if (period === 'AM' && hour === 12) {
                hour = 0;
            }
            
            // Create Date object for selected date and time
            const selectedDateTime = new Date(year, month - 1, day, hour, 0, 0, 0);
            const now = new Date();
            
            // Calculate difference in milliseconds
            const diffMs = selectedDateTime.getTime() - now.getTime();
            
            // Convert to hours
            const diffHours = diffMs / (1000 * 60 * 60);
            
            // Check if within 72 hours and in the future
            return diffHours > 0 && diffHours <= 72;
        } catch (error) {
            console.error('Error parsing date/time:', error);
            return false;
        }
    }, [serviceDate, serviceTime]);

    // Calculate price breakdown for detailed display
    const priceBreakdown = useMemo(() => {
        const r1 = bedrooms;
        const r2 = bathrooms;
        const r3 = Math.max(0, otherRooms);
        
        // Calculate additional area blocks
        let a = 0;
        let additionalAreaFee = 0;
        if (area > getPresetArea) {
            const difference = area - getPresetArea;
            const roundedDifference = Math.floor(difference / 50) * 50;
            a = roundedDifference / 50;
            additionalAreaFee = 10 * a;
        }
        
        const effectivePropertyType = propertyType || 'apartment';
        
        // Calculate base price without additional area
        let basePriceWithoutArea: number;
        let normalBasePriceWithoutArea: number; // For Airbnb discount calculation
        
        if (effectivePropertyType === 'townhouse') {
            basePriceWithoutArea = r1 * 35 + r2 * 35 + r3 * 15;
            normalBasePriceWithoutArea = basePriceWithoutArea; // Same for townhouse
        } else if (effectivePropertyType === 'apartment' || effectivePropertyType === 'house') {
            if (isAirbnb && r2 > 1) {
                // Airbnb formula: r1*30 + (r2-1)*30 + r3*15
                basePriceWithoutArea = r1 * 30 + (r2 - 1) * 30 + r3 * 15;
                // Normal formula for comparison
                normalBasePriceWithoutArea = r1 * 30 + r2 * 30 + r3 * 15;
            } else {
                basePriceWithoutArea = r1 * 30 + r2 * 30 + r3 * 15;
                normalBasePriceWithoutArea = basePriceWithoutArea;
            }
        } else {
            const hourlyRate = hourlyRates[effectivePropertyType];
            basePriceWithoutArea = estimatedHours * hourlyRate;
            normalBasePriceWithoutArea = basePriceWithoutArea;
        }
        
        // Base price (without additional area - area is shown separately)
        const basePrice = basePriceWithoutArea;
        const normalBasePrice = normalBasePriceWithoutArea;
        
        // Calculate property type surcharge (for townhouse - difference from apartment/house)
        // Townhouse uses 35 per room, apartment/house uses 30 per room
        // Difference: (r1*35 + r2*35) - (r1*30 + r2*30) = 5*(r1 + r2)
        let propertyTypeSurcharge = 0;
        let basePriceForDisplay = basePrice; // Base price to show in breakdown
        if (effectivePropertyType === 'townhouse') {
            const apartmentBasePrice = r1 * 30 + r2 * 30 + r3 * 15;
            propertyTypeSurcharge = basePrice - apartmentBasePrice;
            basePriceForDisplay = apartmentBasePrice; // Show apartment price as base, surcharge separately
        }
        
        // Calculate Airbnb discount (difference between normal and Airbnb pricing)
        const airbnbDiscount = isAirbnb && r2 > 1 ? normalBasePrice - basePrice : 0;
        
        // Apply cleaning type multipliers
        const effectiveCleaning = cleaning || 'regular';
        let cleaningMultiplier = 1;
        if (effectiveCleaning === 'deep') {
            cleaningMultiplier = 1.5;
        } else if (effectiveCleaning === 'move') {
            cleaningMultiplier = 2;
        }
        
        // Base price after cleaning multiplier (for display - use basePriceForDisplay which is apartment price for townhouse)
        const basePriceAfterCleaning = basePriceForDisplay * cleaningMultiplier;
        
        // Additional area fee also gets multiplied by cleaning multiplier
        const additionalAreaFeeAfterCleaning = additionalAreaFee * cleaningMultiplier;
        
        // For calculation, we need the full base price (including townhouse surcharge if applicable)
        // So we use the actual basePrice (which includes townhouse pricing), not basePriceForDisplay
        const fullBasePriceAfterCleaning = basePrice * cleaningMultiplier;
        
        // Total price after cleaning and area (use full base price for correct calculation)
        let priceAfterCleaning = fullBasePriceAfterCleaning + additionalAreaFeeAfterCleaning;
        
        // Calculate additional services multiplier
        const hasPet = selectedAddons['pet'];
        const hasAppliances = selectedAddons['appliances'];
        const hasWindows = selectedAddons['windows'];
        const selectedCount = [hasPet, hasAppliances, hasWindows].filter(Boolean).length;
        
        let priceAfterServices = priceAfterCleaning;
        let additionalServicesFee = 0;
        if (selectedCount === 1) {
            priceAfterServices = priceAfterCleaning * 1.2;
            additionalServicesFee = priceAfterServices - priceAfterCleaning;
        } else if (selectedCount === 2) {
            priceAfterServices = priceAfterCleaning * 1.4;
            additionalServicesFee = priceAfterServices - priceAfterCleaning;
        } else if (selectedCount === 3) {
            priceAfterServices = priceAfterCleaning * 1.5;
            additionalServicesFee = priceAfterServices - priceAfterCleaning;
        }
        
        // Calculate urgent fee (25% of price before urgent fee)
        let urgentFee = 0;
        if (isWithin72Hours) {
            urgentFee = priceAfterServices * 0.25;
        }
        
        // Total price (platform fee is already included in base price)
        const totalPrice = priceAfterServices + urgentFee;
        
        // Platform fee is already included in base price, so we calculate it for display only
        // The base price shown already includes 5% platform fee
        // If basePrice = priceWithoutFee * 1.05, then platformFee = basePrice * (0.05 / 1.05)
        // But we need to calculate from the original base price before cleaning multiplier
        const basePriceWithoutCleaning = basePrice;
        const platformFeeInBase = basePriceWithoutCleaning * (0.05 / 1.05);
        // Apply cleaning multiplier to platform fee for display
        const platformFee = platformFeeInBase * cleaningMultiplier;
        
        return {
            basePrice: parseFloat(basePriceAfterCleaning.toFixed(2)),
            urgentFee: parseFloat(urgentFee.toFixed(2)),
            additionalAreaFee: parseFloat(additionalAreaFeeAfterCleaning.toFixed(2)),
            propertyType: effectivePropertyType,
            propertyTypeSurcharge: parseFloat((propertyTypeSurcharge * cleaningMultiplier).toFixed(2)),
            airbnbDiscount: parseFloat((airbnbDiscount * cleaningMultiplier).toFixed(2)),
            additionalServicesFee: parseFloat(additionalServicesFee.toFixed(2)),
            platformFee: parseFloat(platformFee.toFixed(2)),
            platformFeePercent: 5,
            totalPrice: parseFloat(totalPrice.toFixed(2)),
            cleaningMultiplier: cleaningMultiplier,
        };
    }, [cleaning, propertyType, bedrooms, bathrooms, otherRooms, area, getPresetArea, selectedAddons, estimatedHours, isAirbnb, isWithin72Hours]);

    const totalPrice = useMemo(() => {
        return priceBreakdown.totalPrice.toFixed(2);
    }, [priceBreakdown]);

    const toggleAddon = (id: string) => {
        setSelectedAddons(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleOrderServices = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Validate form
        const errors: typeof validationErrors = {};
        let hasErrors = false;
        
        if (cleaning === null) {
            errors.cleaning = true;
            hasErrors = true;
        }
        
        if (propertyType === null) {
            errors.propertyType = true;
            hasErrors = true;
        }
        
        if (!serviceAddress.trim()) {
            errors.serviceAddress = true;
            hasErrors = true;
        }
        
        if (!serviceDate) {
            errors.serviceDate = true;
            hasErrors = true;
        }
        
        if (!serviceTime) {
            errors.serviceTime = true;
            hasErrors = true;
        }
        
        if (hasErrors) {
            setValidationErrors(errors);
            setShowValidationMessage(true);
            // Scroll to first error
            setTimeout(() => {
                const firstErrorField = document.querySelector('.mil-field-error');
                if (firstErrorField) {
                    firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 100);
            return;
        }
        
        // Clear errors if validation passes
        setValidationErrors({});
        setShowValidationMessage(false);
        setIsVerificationModalOpen(true);
    };

    const handlePhoneSubmit = async (phone: string) => {
        try {
            setUserPhone(phone);
            
            // Отправляем код верификации через Supabase Auth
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
            
            console.log('✅ Verification code sent successfully');
        } catch (error) {
            console.error('❌ Error sending verification code:', error);
            alert(error instanceof Error ? error.message : 'Failed to send verification code. Please try again.');
            throw error;
        }
    };

    const handleVerifyCode = async (code: string): Promise<{ userExists?: boolean }> => {
        try {
            // Проверяем код верификации через Supabase Auth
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

            console.log('✅ Phone verification successful');

            // If user already exists, return early - VerificationModal will show app download step
            if (verifyData.userExists) {
                console.log('⚠️ User already exists - showing app download step');
                return { userExists: true };
            }

            // Собираем данные заказа
            const propertyTypeLabel = propertyType === null ? 'Apartment' : propertyType === 'apartment' ? 'Apartment' : propertyType === 'house' ? 'House' : 'Townhouse';
            const effectiveCleaningLabel = cleaning === null ? 'Regular cleaning' : cleaningLabel;
            
            // Формируем адрес (без комментария, только основной адрес)
            // apartment и buzzer будут переданы отдельно и сохранены в БД
            const orderData = {
                cleaning: effectiveCleaningLabel,
                propertyType: propertyTypeLabel,
                area: area,
                bedrooms: bedrooms,
                bathrooms: bathrooms,
                otherRooms: otherRooms,
                serviceAddress: serviceAddress, // Только основной адрес без комментариев
                apartment: apartment.trim() || undefined,
                buzzer: buzzer.trim() || undefined,
                serviceDate: serviceDate,
                serviceTime: serviceTime,
                isAirbnb: isAirbnb,
                selectedAddons: Object.keys(selectedAddons).filter(key => selectedAddons[key]),
                totalPrice: totalPrice,
                phone: userPhone,
                description: `${effectiveCleaningLabel} - ${propertyTypeLabel} (${area} sqft, ${bedrooms} bed, ${bathrooms} bath)`,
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

            // Сохраняем сессию в localStorage для использования на странице success
            if (verifyData.session) {
                localStorage.setItem('supabase_session', JSON.stringify(verifyData.session));
            }

            // Закрываем модальное окно верификации
            setIsVerificationModalOpen(false);

            // Перенаправляем на Stripe Checkout
            if (data.url) {
                window.location.href = data.url;
            } else {
                throw new Error('No checkout URL received');
            }

            // Return success (user doesn't exist, proceeding to checkout)
            return { userExists: false };
        } catch (error) {
            console.error('Checkout error:', error);
            alert(error instanceof Error ? error.message : 'Failed to proceed to payment. Please try again.');
            setIsVerificationModalOpen(false);
            throw error;
        }
    };

    const cleaningLabel = selectedCleaning ? selectedCleaning.label : 'Select service';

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
                                <div className={`mil-input-frame mil-custom-select mil-field-error ${isSelectOpen ? 'mil-active' : ''} ${validationErrors.cleaning ? 'mil-has-error' : ''}`}>
                                    <div
                                        className={`mil-select-button mil-br-md mil-bg-m-4 ${validationErrors.cleaning ? 'mil-error-border' : ''}`}
                                        onClick={() => {
                                            setIsSelectOpen(v => !v);
                                            setIsPropertyTypeOpen(false);
                                            setIsDateOpen(false);
                                            setIsTimeOpen(false);
                                            if (validationErrors.cleaning) {
                                                setValidationErrors(prev => ({ ...prev, cleaning: false }));
                                            }
                                        }}
                                        role="button"
                                        aria-haspopup="listbox"
                                        aria-expanded={isSelectOpen}
                                    >
                                        <span className="mil-selected-value mil-fs-18 mil-fw-600 mil-m-1">{cleaning === null ? 'Select service' : cleaningLabel}</span>
                                    </div>
                                    <ul className="mil-select-dropdown mil-cleaning-type mil-br-md" role="listbox">
                                        {CLEANINGS.map(opt => (
                                            <li key={opt.id}>
                                                <label className="mil-fs-16 mil-cleaning-type-label">
                                                    <input
                                                        type="radio"
                                                        name="cleaning"
                                                        checked={cleaning === opt.id}
                                                        onChange={() => { 
                                                        setCleaning(opt.id); 
                                                        setIsSelectOpen(false);
                                                        if (validationErrors.cleaning) {
                                                            setValidationErrors(prev => ({ ...prev, cleaning: false }));
                                                        }
                                                    }}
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
                <div className={`mil-input-frame mil-custom-select mil-small-select mil-field-error ${isDateOpen ? 'mil-active' : ''} ${validationErrors.serviceDate ? 'mil-has-error' : ''}`}>
                    <div 
                        className={`mil-select-button mil-br-md mil-bg-m-4 ${validationErrors.serviceDate ? 'mil-error-border' : ''}`}
                        onClick={() => {
                            setIsDateOpen(v => !v);
                            setIsTimeOpen(false);
                            setIsSelectOpen(false);
                            setIsPropertyTypeOpen(false);
                            if (validationErrors.serviceDate) {
                                setValidationErrors(prev => ({ ...prev, serviceDate: false }));
                            }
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
                                                if (validationErrors.serviceDate) {
                                                    setValidationErrors(prev => ({ ...prev, serviceDate: false }));
                                                }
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
                <div className={`mil-input-frame mil-custom-select mil-field-error ${isTimeOpen ? 'mil-active' : ''} ${validationErrors.serviceTime ? 'mil-has-error' : ''}`}>
                    <div
                        className={`mil-select-button mil-br-md mil-bg-m-4 ${validationErrors.serviceTime ? 'mil-error-border' : ''}`}
                        onClick={()=>{
                            setIsTimeOpen(v=>!v);
                            setIsDateOpen(false);
                            setIsSelectOpen(false);
                            setIsPropertyTypeOpen(false);
                            if (validationErrors.serviceTime) {
                                setValidationErrors(prev => ({ ...prev, serviceTime: false }));
                            }
                        }}
                        role="button"
                        aria-haspopup="listbox"
                        aria-expanded={isTimeOpen}
                    >
                        <span className="mil-selected-value mil-fs-18 mil-fw-600 mil-m-1">{serviceTime ? serviceTime : 'Select time'}</span>
                    </div>
                    <ul className="mil-select-dropdown mil-cleaning-type mil-br-md mil-time-picker-grid" role="listbox" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                        {timeSlots.map(t => {
                            const isPast = isTimeSlotPast(t);
                            return (
                                <li key={t} style={{ textAlign: 'center' }}>
                                    <label 
                                        className={`mil-fs-16 mil-cleaning-type-label ${isPast ? 'mil-time-past' : ''}`} 
                                        style={{ 
                                            display: 'flex', 
                                            justifyContent: 'center', 
                                            alignItems: 'center'
                                        }}
                                    >
                                        <input
                                            type="radio"
                                            name="time-slot"
                                            checked={serviceTime===t}
                                            disabled={isPast}
                                            onChange={()=>{ 
                                                if (!isPast) {
                                                    setServiceTime(t); 
                                                    setIsTimeOpen(false);
                                                    if (validationErrors.serviceTime) {
                                                        setValidationErrors(prev => ({ ...prev, serviceTime: false }));
                                                    }
                                                }
                                            }}
                                        />
                                        <span style={{ 
                                            color: isPast ? '#e0e0e0' : 'inherit',
                                            textDecoration: isPast ? 'line-through' : 'none'
                                        }}>{t}</span>
                                    </label>
                                </li>
                            );
                        })}
                    </ul>
                    <i className="fa-solid fa-chevron-down mil-a-2"></i>
                </div>
            </div>
                            <div className="col-12 col-md-2 mil-sm-mb-15">
                                <div className={`mil-input-frame mil-custom-select mil-field-error ${isPropertyTypeOpen ? 'mil-active' : ''} ${validationErrors.propertyType ? 'mil-has-error' : ''}`}>
                                    <div
                                        className={`mil-select-button mil-br-md mil-bg-m-4 ${validationErrors.propertyType ? 'mil-error-border' : ''}`}
                                        onClick={() => {
                                            setIsPropertyTypeOpen(v => !v);
                                            setIsSelectOpen(false);
                                            setIsDateOpen(false);
                                            setIsTimeOpen(false);
                                            if (validationErrors.propertyType) {
                                                setValidationErrors(prev => ({ ...prev, propertyType: false }));
                                            }
                                        }}
                                        role="button"
                                        aria-haspopup="listbox"
                                        aria-expanded={isPropertyTypeOpen}
                                    >
                                        <span className="mil-selected-value mil-fs-18 mil-fw-600 mil-m-1">
                                            {propertyType === null ? 'Select property' : propertyType === 'apartment' ? 'Apartment' : propertyType === 'house' ? 'House' : 'Townhouse'}
                                        </span>
                                    </div>
                                    <ul className="mil-select-dropdown mil-cleaning-type mil-br-md" role="listbox">
                                        <li>
                                            <label className="mil-fs-16 mil-cleaning-type-label">
                                                <input
                                                    type="radio"
                                                    name="property"
                                                    checked={propertyType === 'apartment'}
                                                    onChange={() => { 
                                                        setPropertyType('apartment'); 
                                                        setIsPropertyTypeOpen(false);
                                                        if (validationErrors.propertyType) {
                                                            setValidationErrors(prev => ({ ...prev, propertyType: false }));
                                                        }
                                                    }}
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
                                                    onChange={() => { 
                                                        setPropertyType('house'); 
                                                        setIsPropertyTypeOpen(false);
                                                        if (validationErrors.propertyType) {
                                                            setValidationErrors(prev => ({ ...prev, propertyType: false }));
                                                        }
                                                    }}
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
                                                    onChange={() => { 
                                                        setPropertyType('townhouse'); 
                                                        setIsPropertyTypeOpen(false);
                                                        if (validationErrors.propertyType) {
                                                            setValidationErrors(prev => ({ ...prev, propertyType: false }));
                                                        }
                                                    }}
                                                />
                                                <span>Townhouse</span>
                                            </label>
                                        </li>
                                    </ul>
                                    <i className="fa-solid fa-chevron-down mil-a-2"></i>
                                </div>
                            </div>
                            <div className="col-12 col-md-1 mil-sm-mb-15 mil-airbnb-wrapper">
                                <label className={`mil-service-item mil-custom-checkbox mil-airbnb-checkbox mil-br-md mil-airbnb-tooltip-container ${isAirbnb ? 'mil-checked' : ''}`}>
                                    <input
                                        type="checkbox"
                                        className="mil-additional-service"
                                        checked={isAirbnb}
                                        onChange={() => setIsAirbnb(v => !v)}
                                    />
                                    <span className="mil-service-name mil-fs-18"><i className="fa-brands fa-airbnb mil-airbnb-colour"></i></span>
                                    <span className="mil-airbnb-tooltip">Airbnb Property</span>
                                </label>
                            </div>
                        </div>

                        {/* First row: Address | (Buzzer/Unit if selected) | Rooms */}{/* Main row wrapper */}
<div className="row mil-aic mil-mb-15">
    {/* Left column: Address + Area Slider stacked */}
    <div className="col-12 col-md-9">
        {/* Address row with conditional Unit/Buzzer */}
        <div className="row mil-mb-15 mil-address-row-transition">
            <div className={`col-12 ${isAddressSelected ? 'col-md-8' : 'col-md-12'} mil-address-column-transition`}>
                <div className="mil-calc-panel mil-br-md">
                    <div className="mil-aic mil-mb-30 mil-service-address-container">
                        <label htmlFor="service-address" className="mil-m-1 mil-fw-600 mil-mr-30 mil-fs-18">Address:</label>
                        <div className="mil-service-address-input-wrapper mil-relative">
                            <input
                                id="service-address"
                                type="text"
                                className={`mil-service-address-input mil-field-error ${validationErrors.serviceAddress ? 'mil-error-border' : ''}`}
                                placeholder="Start typing your address..."
                                value={serviceAddress}
                                onChange={(e) => {
                                    setServiceAddress(e.target.value);
                                    if (isAddressSelected && !addressSuggestions.some(s => s.placeName === e.target.value)) {
                                        setIsAddressSelected(false);
                                    }
                                    if (validationErrors.serviceAddress) {
                                        setValidationErrors(prev => ({ ...prev, serviceAddress: false }));
                                    }
                                }}
                                onFocus={() => {
                                    if (addressSuggestions.length > 0) {
                                        setIsAddressDropdownOpen(true);
                                    }
                                }}
                                autoComplete="off"
                            />
                            {isLoadingAddresses && (
                                <i className="fa-solid fa-spinner fa-spin mil-address-loading"></i>
                            )}
                            {!isLoadingAddresses && (
                                <i className="far fa-solid fa-location-dot"></i>
                            )}
                            {isAddressDropdownOpen && addressSuggestions.length > 0 && (
                                <ul className="mil-address-suggestions mil-br-md">
                                    {addressSuggestions.map((suggestion) => (
                                        <li
                                            key={suggestion.id}
                                            onClick={() => {
                                                setServiceAddress(suggestion.placeName);
                                                setIsAddressSelected(true);
                                                setIsAddressDropdownOpen(false);
                                                setAddressSuggestions([]);
                                                if (validationErrors.serviceAddress) {
                                                    setValidationErrors(prev => ({ ...prev, serviceAddress: false }));
                                                }
                                            }}
                                            className="mil-address-suggestion-item"
                                        >
                                            <span className="mil-suggestion-text">{suggestion.placeName}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Unit/Buzzer (conditional) */}
            {showBuzzerUnit && (
                <div className="col-12 col-md-4 mil-buzzer-column-transition">
                    <div className="mil-calc-panel mil-br-md">
                        <div className="mil-aic mil-mb-30 mil-address-details-container">
                            <div className="row mil-g-10" style={{ width: '100%', margin: 0 }}>
                                <div className="col-6">
                                    <div className="mil-address-detail-field">
                                        <input
                                            id="apartment"
                                            type="text"
                                            className="mil-address-detail-input"
                                            placeholder="Unit #"
                                            value={apartment}
                                            onChange={(e) => setApartment(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="mil-address-detail-field">
                                        <input
                                            id="buzzer"
                                            type="text"
                                            className="mil-address-detail-input"
                                            placeholder="Buzzer"
                                            value={buzzer}
                                            onChange={(e) => setBuzzer(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* Area Slider - always full width within col-md-9 */}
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

    {/* Right column: Rooms (full height) */}
    <div className="col-12 col-md-3">
        <div className="mil-calc-panel-2 mil-br-md mil-mb-15 mil-h-100">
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
</div>                        {cleaning !== 'move' && (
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

                        {showValidationMessage && (
                            <div className="mil-validation-message mil-br-md mil-mb-15">
                                <div className="mil-validation-content">
                                    <i className="fa-solid fa-circle-exclamation mil-validation-icon"></i>
                                    <span className="mil-validation-text">Please fill in all required fields to continue</span>
                                </div>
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
                breakdown={priceBreakdown}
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