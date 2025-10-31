"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Header() {
    const [isMenuActive, setIsMenuActive] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    // Определяем, на странице ли /regular
    const isRegularPage = pathname === '/regular';

    useEffect(() => {
        // Эффект скролла - изменение стилей при прокрутке
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuActive(!isMenuActive);
    };

    const closeMenu = () => {
        setIsMenuActive(false);
    };

    return (
        <header className={`mil-top-panel ${isScrolled ? 'mil-scroll' : ''} ${isRegularPage ? 'mil-dark-text' : ''}`}>
            <div className="container">
                <div className="mil-tp-content">
                    <div className="mil-left">
                        <Link href="/" className="mil-logo mil-hover-bri-105">
                            <Image 
                                src="/img/QleanLogo.png" 
                                alt="QleanMe Logo" 
                                width={120} 
                                height={40}
                            />
                        </Link>
                    </div>
                    
                    <nav className={`mil-main-menu ${isMenuActive ? 'mil-active' : ''}`}>
                        <ul id="swupMenu" className="mil-menu-transition mil-aic mil-m-4">
                            <li className={pathname === '/' ? 'mil-current' : ''}>
                                <Link href="/" onClick={closeMenu}>Home</Link>
                            </li>
                            <li className={`mil-has-children ${isRegularPage ? 'mil-current' : ''}`}>
                                <Link href="/services" onClick={closeMenu}>Services</Link>
                                <ul>
                                    <li>
                                        <Link href="/regular" onClick={closeMenu}>Basic Services</Link>
                                    </li>
                                    <li>
                                        <Link href="/moving" onClick={closeMenu}>Additional Services</Link>
                                    </li>
                                    <li>
                                        <Link href="/deep" onClick={closeMenu}>Price Calculator</Link>
                                    </li>
                                    <li>
                                        <Link href="/subscription" onClick={closeMenu}>Subscription</Link>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <Link href="/about" onClick={closeMenu}>About</Link>
                            </li>
                            <li>
                                <Link href="/contact" onClick={closeMenu}>Contact</Link>
                            </li>
                        </ul>
                    </nav>
                    
                    <div className="mil-right mil-jce">
                        <div className="mil-tp-phone mil-aic mil-mr-60 mil-sm-mr-15">
                            <i className="fa-solid fa-phone mil-icon mil-sm mil-bg-a-2 mil-m-4 mil-mr-15 mil-sm-hidden"></i>
                            <Link href="tel:+18881234567" className="mil-fw-600" data-no-swup>+1 (888) 123-4567</Link>
                        </div>
                        <Link href="/contact"
                           className="mil-btn mil-lg mil-bg-a-1 mil-br-xl mil-hover-bri-105 mil-icon-btn mil-hover-scale mil-md-hidden">
                            <span>Order cleaning</span>
                            <i className="fa-solid fa-wand-magic-sparkles mil-bg-m-1 mil-a-1"></i>
                        </Link>
                        <div className={`mil-menu-btn ${isMenuActive ? 'mil-active' : ''}`} onClick={toggleMenu}>
                            <span></span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}
