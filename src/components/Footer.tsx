"use client"

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function Footer() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
        <footer>
            <div className="mil-footer-bg">
                <video className="mil-footer-bg mil-scale-img" data-value-1="1" data-value-2="1.3" autoPlay={true}
                       loop muted
                       playsInline preload="auto">
                    <source src="/img/footer.mp4" type="video/mp4" />
                </video>
            </div>
            <div className="mil-footer-content">
                <div className="container">
                    <div className="row mil-p-f-60">
                        <div className="col-lg-7 col-md-6 col-sm-12 mil-mb-60">
                            <div className="row">
                                <div className="col-8 col-md-6">
                                    <Link href="/" className="mil-mb-30">
                                        <Image 
                                            src="/img/QleanLogo.png" 
                                            alt="QleanMe Logo" 
                                            width={120} 
                                            height={120}
                                        />
                                    </Link>
                                    <p className="mil-mb-30 mil-fs-18">Subscribe our newsletter</p>
                                    {isClient ? (
                                        // Рендерим форму только на клиенте
                                        <form className="mil-subscribe">
                                            <input type="email" className="mil-bg-m-1 mil-br-xl" placeholder="Your email"
                                                   id="subscribe" name="subscribe"/>
                                            <button type="submit" className="mil-bg-a-1"><i
                                                className="fa-solid fa-arrow-right"></i></button>
                                        </form>
                                    ) : (
                                        // На сервере рендерим заглушку
                                        <div className="mil-subscribe">
                                            <div className="mil-bg-m-1 mil-br-xl mil-subscribe-placeholder"></div>
                                            <div className="mil-bg-a-1 mil-subscribe-button-placeholder"></div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5 col-md-6 col-sm-12 mil-mb-60">
                            <div className="row">
                                <div className="col-6">
                                    <ul>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20">
                                            <Link href="/">Home</Link>
                                        </li>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20">
                                            <Link href="/about">About</Link>
                                        </li>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20">
                                            <Link href="/contact">Contact</Link>
                                        </li>
                                    </ul>
                                </div>
                                <div className="col-6">
                                    <ul>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20">
                                            <Link href="/regular">Basic Cleaning</Link>
                                        </li>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20">
                                            <Link href="/deep">Deep Cleaning</Link>
                                        </li>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20">
                                            <Link href="/moving">Move In/Out Cleaning</Link>
                                        </li>
                                        <li className="mil-up-text mil-mb-20">
                                            Cleaning Subscription <sup className="mil-a-1">SOON</sup>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mil-dots"></div>
                    <div className="row mil-p-f-60 mil-sm-column-r">
                        <div className="col-lg-7 col-md-6 col-sm-12 mil-column mil-jcb mil-mb-60">
                            <ul className="mil-aic mil-mb-30">
                                <li className="mil-mr-20 mil-fs-20 mil-m-3">
                                    <Link href="mailto:info@qleanme.com" target="_blank" className="mil-hover-a-1">
                                        <i className="fa-solid fa-envelope"></i>
                                    </Link>
                                </li>
                                <li className="mil-mr-20 mil-fs-20 mil-m-3">
                                    <Link href="https://facebook.com/qleanme" target="_blank" className="mil-hover-a-1">
                                        <i className="fa-brands fa-facebook"></i>
                                    </Link>
                                </li>
                                <li className="mil-mr-20 mil-fs-20 mil-m-3">
                                    <Link href="https://instagram.com/qleanme" target="_blank" className="mil-hover-a-1">
                                        <i className="fa-brands fa-instagram"></i>
                                    </Link>
                                </li>
                                <li className="mil-fs-20 mil-m-3">
                                    <Link href="https://tiktok.com/@qleanme" target="_blank" className="mil-hover-a-1">
                                        <i className="fa-brands fa-tiktok"></i>
                                    </Link>
                                </li>
                            </ul>
                            <ul className="mil-aic">
                                <li className="mil-hover-m-4 mil-mr-20">
                                    <Link href="/privacy">Privacy Policy</Link>
                                </li>
                                <li className="mil-hover-m-4 mil-mr-20">
                                    <Link href="/terms">Terms and conditions</Link>
                                </li>
                                <li className="mil-hover-m-4 mil-mr-20">
                                    <Link href="/cookies">Cookies Policy</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg-5 col-md-6 col-sm-12 mil-mb-60">
                            <div className="row mil-jcb">
                                <div className="col-6">
                                </div>
                                <div className="col-6">
                                    <h5 className="mil-fs-22 mil-fw-600 mil-m-3 mil-mb-20">Head Office</h5>
                                    <p className="mil-mb-20">6060 Silver Drive, <br/>Burnaby, BC V5H 0H5</p>
                                    {/* Phone number commented out */}
                                    {/* <p className="mil-up-text mil-a-1">+1 (888) 123-45678</p> */}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mil-dots"></div>
                    <div className="mil-footer-bottom mil-aic mil-jcb">
                        <p>© Copyright 2025 - QleanMe Cleaning Technologies Inc. - All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}