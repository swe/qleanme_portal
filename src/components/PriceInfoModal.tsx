'use client';

import { useCallback } from 'react';

interface PriceBreakdown {
    basePrice: number;
    urgentFee: number;
    additionalAreaFee: number;
    propertyType: 'apartment' | 'house' | 'townhouse';
    propertyTypeSurcharge: number;
    airbnbDiscount: number;
    additionalServicesFee: number;
    platformFee: number;
    platformFeePercent: number;
    totalPrice: number;
    cleaningMultiplier?: number;
}

interface PriceInfoModalProps {
    isOpen: boolean;
    onClose: () => void;
    breakdown?: PriceBreakdown;
}

export default function PriceInfoModal({ isOpen, onClose, breakdown }: PriceInfoModalProps) {
    // Предотвращение закрытия при клике на само окно
    const handleWindowClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
    }, []);

    // Закрытие при клике на backdrop
    const handleBackdropClick = useCallback(() => {
        onClose();
    }, [onClose]);

    const formatPrice = (price: number) => {
        return price.toFixed(2);
    };

    const getPropertyTypeLabel = (type: string) => {
        const labels: Record<string, string> = {
            apartment: 'Apartment',
            house: 'House',
            townhouse: 'Townhouse',
        };
        return labels[type] || type;
    };

    if (!breakdown) {
        return null;
    }

    // For Airbnb, show base price $30 higher for display purposes
    // The $30 should be multiplied by the cleaning multiplier to match the base price calculation
    const cleaningMultiplier = breakdown.cleaningMultiplier || 1;
    let displayedBasePrice = breakdown.basePrice;
    
    // For Airbnb, add $30 to base price
    if (breakdown.airbnbDiscount > 0) {
        displayedBasePrice = breakdown.basePrice + (30 * cleaningMultiplier);
    }
    
    // For townhouse, ensure base price is shown correctly (should already be apartment price from breakdown)
    // If propertyTypeSurcharge exists, base price should be breakdown.basePrice (which is already the apartment price)

    return (
        <div 
            className={`mil-price-info-popup ${isOpen ? 'mil-active' : ''}`}
            onClick={handleBackdropClick}
        >
            <div className="mil-price-info-container">
                <i 
                    className="fa-solid fa-xmark mil-close-popup" 
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                    }}
                ></i>
                <div 
                    className="mil-price-info-window"
                    onClick={handleWindowClick}
                >
                    <div className="mil-price-info-content">
                        <h3 className="mil-price-breakdown-title">Price Breakdown</h3>
                        
                        {/* Transparency Message */}
                        <div className="mil-price-transparency-message">
                            <i className="fa-solid fa-circle-check mil-price-transparency-icon"></i>
                            <div className="mil-price-transparency-text">
                                <p className="mil-price-transparency-title">Honest & Transparent Pricing</p>
                                <p className="mil-price-transparency-description">
                                    We believe in fair and transparent pricing. Every component of your service cost is clearly shown below, 
                                    so you know exactly what you're paying for. Our 5% platform fee is already included in the base price—no hidden fees, no surprises.
                                </p>
                            </div>
                        </div>
                        
                        {/* Total Price Display */}
                        <div className="mil-price-breakdown-total">
                            <span className="mil-price-breakdown-total-label">Total</span>
                            <span className="mil-price-breakdown-total-amount">${formatPrice(breakdown.totalPrice)}</span>
                        </div>

                        {/* Price Breakdown List */}
                        <div className="mil-price-breakdown-list">
                            {/* Base Price */}
                            <div className="mil-price-breakdown-item">
                                <div className="mil-price-breakdown-item-content">
                                    <span className="mil-price-breakdown-label">Base price</span>
                                    <span className="mil-price-breakdown-description">Core cleaning service based on property size</span>
                                </div>
                                <span className="mil-price-breakdown-value">${formatPrice(displayedBasePrice)}</span>
                            </div>

                            {/* Urgent Fee */}
                            {breakdown.urgentFee > 0 && (
                                <div className="mil-price-breakdown-item">
                                    <div className="mil-price-breakdown-item-content">
                                        <span className="mil-price-breakdown-label">Urgent booking fee</span>
                                        <span className="mil-price-breakdown-description">Service requested within 72 hours</span>
                                    </div>
                                    <span className="mil-price-breakdown-value mil-price-breakdown-positive">+${formatPrice(breakdown.urgentFee)}</span>
                                </div>
                            )}

                            {/* Additional Area */}
                            {breakdown.additionalAreaFee > 0 && (
                                <div className="mil-price-breakdown-item">
                                    <div className="mil-price-breakdown-item-content">
                                        <span className="mil-price-breakdown-label">Additional area</span>
                                        <span className="mil-price-breakdown-description">Extra square footage beyond standard size</span>
                                    </div>
                                    <span className="mil-price-breakdown-value mil-price-breakdown-positive">+${formatPrice(breakdown.additionalAreaFee)}</span>
                                </div>
                            )}

                            {/* Property Type */}
                            {breakdown.propertyTypeSurcharge > 0 ? (
                                <div className="mil-price-breakdown-item">
                                    <div className="mil-price-breakdown-item-content">
                                        <span className="mil-price-breakdown-label">Property type</span>
                                        <span className="mil-price-breakdown-description">{getPropertyTypeLabel(breakdown.propertyType)} - Premium rate</span>
                                    </div>
                                    <span className="mil-price-breakdown-value mil-price-breakdown-positive">+${formatPrice(breakdown.propertyTypeSurcharge)}</span>
                                </div>
                            ) : (
                                <div className="mil-price-breakdown-item">
                                    <div className="mil-price-breakdown-item-content">
                                        <span className="mil-price-breakdown-label">Property type</span>
                                        <span className="mil-price-breakdown-description">{getPropertyTypeLabel(breakdown.propertyType)}</span>
                                    </div>
                                    <span className="mil-price-breakdown-value mil-price-breakdown-neutral">—</span>
                                </div>
                            )}

                            {/* Airbnb Discount */}
                            {breakdown.airbnbDiscount > 0 && (
                                <div className="mil-price-breakdown-item">
                                    <div className="mil-price-breakdown-item-content">
                                        <span className="mil-price-breakdown-label">Airbnb agreement discount</span>
                                        <span className="mil-price-breakdown-description">Special rate for Airbnb properties</span>
                                    </div>
                                    <span className="mil-price-breakdown-value mil-price-breakdown-negative">-${formatPrice(breakdown.airbnbDiscount)}</span>
                                </div>
                            )}

                            {/* Additional Services */}
                            {breakdown.additionalServicesFee > 0 && (
                                <div className="mil-price-breakdown-item">
                                    <div className="mil-price-breakdown-item-content">
                                        <span className="mil-price-breakdown-label">Additional services</span>
                                        <span className="mil-price-breakdown-description">Extra services like window cleaning, appliances, or pet cleanup</span>
                                    </div>
                                    <span className="mil-price-breakdown-value mil-price-breakdown-positive">+${formatPrice(breakdown.additionalServicesFee)}</span>
                                </div>
                            )}

                            {/* Platform Fee - Already Included */}
                            <div className="mil-price-breakdown-item mil-price-breakdown-item-platform">
                                <div className="mil-price-breakdown-item-content">
                                    <span className="mil-price-breakdown-label">Platform fee (included)</span>
                                    <span className="mil-price-breakdown-description">{breakdown.platformFeePercent}% service charge already included in base price</span>
                                </div>
                                <span className="mil-price-breakdown-value mil-price-breakdown-neutral">${formatPrice(breakdown.platformFee)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
