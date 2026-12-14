"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import Icon from '@/components/icons/Icon';
import LogoMark from './LogoMark';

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

export default function Header() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [menu, setMenu] = useState<{ open: boolean; path: string }>({ open: false, path: pathname });
    const [servicesOpen, setServicesOpen] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const isMenuOpen = menu.open && menu.path === pathname;
    const isServicePage = SERVICES.some((s) => s.href === pathname);
    const isHomePage = pathname === "/";

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!isMenuOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setMenu({ open: false, path: pathname });
                menuButtonRef.current?.focus();
            }
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [isMenuOpen, pathname]);

    const closeMenu = () => setMenu({ open: false, path: pathname });

    return (
        <header
            className={`mil-top-panel ${isScrolled ? "mil-scroll" : ""} ${isServicePage ? "mil-dark-text" : ""} ${isHomePage ? "mil-home-page" : ""}`}
        >
            <div className="container">
                <div className="mil-tp-content">
                    <div className="mil-left">
                        <Link href="/" className="mil-logo mil-hover-bri-105" aria-label={`${site.name} home`}>
                            <span className="q-wordmark" aria-hidden="true">
                                <LogoMark className="q-logo-mark" />
                                cleaningus<span className="q-wordmark-dot">.</span>
                            </span>
                        </Link>
                    </div>

                    <nav
                        id="main-menu"
                        className={`mil-main-menu ${isMenuOpen ? "mil-active" : ""}`}
                        aria-label="Main"
                    >
                        <ul className="mil-menu-transition mil-aic mil-m-4">
                            <li className={isHomePage ? "mil-current" : ""}>
                                <Link href="/" onClick={closeMenu} aria-current={isHomePage ? "page" : undefined}>
                                    Home
                                </Link>
                            </li>
                            <li className={`mil-has-children ${isServicePage ? "mil-current" : ""} ${servicesOpen ? "q-open" : ""}`}>
                                <button
                                    type="button"
                                    className="q-menu-toggle"
                                    aria-expanded={servicesOpen}
                                    aria-controls="services-submenu"
                                    onClick={() => setServicesOpen((v) => !v)}
                                >
                                    Services
                                </button>
                                <ul id="services-submenu">
                                    {SERVICES.map((s) => (
                                        <li key={s.href} className={pathname === s.href ? "mil-current" : ""}>
                                            <Link
                                                href={s.href}
                                                onClick={closeMenu}
                                                aria-current={pathname === s.href ? "page" : undefined}
                                            >
                                                {s.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </li>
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
                            </li>
                        </ul>
                    </nav>

                    <div className="mil-right mil-jce">
                        <div className="mil-tp-phone mil-aic mil-mr-60 mil-sm-mr-15">
                            <Icon name="phone" className="mil-icon mil-sm mil-bg-a-2 mil-m-4 mil-mr-15 mil-sm-hidden" />
                            <a href={site.phone.href} className="mil-fw-600 q-header-phone">
                                {site.phone.display}
                            </a>
                            <a href={site.phone.href} className="q-header-call" aria-label={`Call ${site.phone.display}`}>
                                <Icon name="phone" />
                            </a>
                        </div>
                        <Link
                            href="/#booking"
                            className="mil-btn mil-lg mil-bg-a-1 mil-br-xl mil-hover-bri-105 mil-icon-btn mil-hover-scale mil-md-hidden"
                        >
                            <span>Book a clean</span>
                            <Icon name="wand-magic-sparkles" className="mil-bg-m-1 mil-a-1" />
                        </Link>
                        <button
                            ref={menuButtonRef}
                            type="button"
                            className={`mil-menu-btn ${isMenuOpen ? "mil-active" : ""}`}
                            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isMenuOpen}
                            aria-controls="main-menu"
                            onClick={() => setMenu({ open: !isMenuOpen, path: pathname })}
                        >
                            <span></span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
