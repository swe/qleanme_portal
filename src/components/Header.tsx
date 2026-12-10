"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
<<<<<<< Updated upstream
import Image from "next/image";
=======
import { site } from "@/content/site";
import Icon from '@/components/icons/Icon';

const SERVICES = [
    { href: "/regular", label: "Regular cleaning" },
    { href: "/deep", label: "Deep cleaning" },
    { href: "/moving", label: "Move in/out cleaning" },
    { href: "/subscription", label: "Recurring plans" },
];

const PAGES = [
    { href: "/about", label: "About us" },
    { href: "/contact", label: "Contact" },
];
>>>>>>> Stashed changes

export default function Header() {
    const [isMenuActive, setIsMenuActive] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    // Определяем, на главной странице ли
    const isHomePage = pathname === '/';

    // Определяем, на странице ли /regular, /deep или /moving
    const isRegularPage = pathname === '/regular';
    const isDeepPage = pathname === '/deep';
    const isMovingPage = pathname === '/moving';

    // Определяем, на странице ли About или Contact
    const isAboutPage = pathname === '/about';
    const isContactPage = pathname === '/contact';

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
        <header className={`mil-top-panel ${isScrolled ? 'mil-scroll' : ''} ${isRegularPage || isDeepPage || isMovingPage ? 'mil-dark-text' : ''} ${isHomePage ? 'mil-home-page' : ''}`}>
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
                            <li className={`mil-has-children ${isRegularPage || isDeepPage || isMovingPage ? 'mil-current' : ''}`}>
                                <span>Services</span>
                                <ul>
                                    <li className={isRegularPage ? 'mil-current' : ''}>
                                        <Link href="/regular" onClick={closeMenu}>Regular Cleaning</Link>
                                    </li>
                                    <li className={isDeepPage ? 'mil-current' : ''}>
                                        <Link href="/deep" onClick={closeMenu}>Deep Cleaning</Link>
                                    </li>
                                    <li className={isMovingPage ? 'mil-current' : ''}>
                                        <Link href="/moving" onClick={closeMenu}>Move In/Out Cleaning</Link>
                                    </li>
                                </ul>
                            </li>
<<<<<<< Updated upstream
                            <li className={isAboutPage ? 'mil-current' : ''}>
                                <Link href="/about" onClick={closeMenu}>About</Link>
                            </li>
                            <li className={isContactPage ? 'mil-current' : ''}>
                                <Link href="/contact" onClick={closeMenu}>Contact</Link>
=======
                            {PAGES.map((p) => (
                                <li key={p.href} className={pathname === p.href ? "mil-current" : ""}>
                                    <Link href={p.href} onClick={closeMenu} aria-current={pathname === p.href ? "page" : undefined}>
                                        {p.label}
                                    </Link>
                                </li>
                            ))}
                            <li className="q-menu-cta">
                                <Link href="/#booking" onClick={closeMenu} className="mil-btn mil-bg-a-1 mil-br-xl">
                                    Book a clean
                                </Link>
>>>>>>> Stashed changes
                            </li>
                        </ul>
                    </nav>
                    
                    <div className="mil-right mil-jce">
                        <div className="mil-tp-phone mil-aic mil-mr-60 mil-sm-mr-15">
                            <i className="fa-solid fa-phone mil-icon mil-sm mil-bg-a-2 mil-m-4 mil-mr-15 mil-sm-hidden"></i>
                            <Link href="tel:+18881234567" className="mil-fw-600" data-no-swup>+1 (888) 123-4567</Link>
                        </div>
<<<<<<< Updated upstream
                        <Link href="/contact"
                           className="mil-btn mil-lg mil-bg-a-1 mil-br-xl mil-hover-bri-105 mil-icon-btn mil-hover-scale mil-md-hidden">
                            <span>Order cleaning</span>
                            <i className="fa-solid fa-wand-magic-sparkles mil-bg-m-1 mil-a-1"></i>
=======
                        <Link
                            href="/#booking"
                            className="mil-btn mil-lg mil-bg-a-1 mil-br-xl mil-hover-bri-105 mil-icon-btn mil-hover-scale mil-md-hidden"
                        >
                            <span>Book a clean</span>
                            <Icon name="wand-magic-sparkles" className="mil-bg-m-1 mil-a-1" />
>>>>>>> Stashed changes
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
