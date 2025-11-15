'use client';

import { useCallback } from 'react';

interface PriceInfoModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function PriceInfoModal({ isOpen, onClose }: PriceInfoModalProps) {
    // Предотвращение закрытия при клике на само окно
    const handleWindowClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
    }, []);

    // Закрытие при клике на backdrop
    const handleBackdropClick = useCallback(() => {
        onClose();
    }, [onClose]);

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
                        <h3 className="mil-fs-32 mil-mb-30">Price Information</h3>
                        <div className="mil-price-info-text">
                            <p className="mil-mb-15">
                                The total price is calculated based on the following factors:
                            </p>
                            <ul className="mil-price-info-list">
                                <li>Number of bedrooms</li>
                                <li>Number of bathrooms</li>
                                <li>Number of other rooms</li>
                                <li>Property type (Apartment, House, or Townhouse)</li>
                                <li>Additional area beyond the preset size</li>
                                <li>Selected additional services (window cleaning, appliance cleaning, pet services)</li>
                            </ul>
                            <p className="mil-mt-30">
                                The base price is calculated using a formula that takes into account the number of rooms and property type. 
                                Additional services may apply multipliers to the final price.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
