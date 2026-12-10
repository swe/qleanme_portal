export default function Footer() {
    return (
        <footer>
            <div className="mil-footer-bg">
                <video className="mil-footer-bg mil-scale-img">
                    <source src="img/ui/footer.mp4"/>
                </video>
            </div>
            <div className="mil-footer-content">
                <div className="container">
<<<<<<< Updated upstream
                    <div className="row mil-p-f-60">
                        <div className="col-lg-7 col-md-6 col-sm-12 mil-mb-60">
                            <div className="row">
                                <div className="col-8 col-md-6">
                                    <a href="#top" className="mil-logo mil-hover-bri-105 mil-mb-30 mil-up mil-logo-width">
                                        <img src="img/ui/logo-light.png" alt="logo" className="mil-light"/>
                                    </a>
                                    <p className="mil-mb-30 mil-fs-18">Subscribe our newsletter</p>
                                    <form className="mil-subscribe">
                                        <input type="email" className="mil-bg-m-1 mil-br-xl" placeholder="Your email"
                                               id="subscribe" name="subscribe"/>
                                        <button type="submit" className="mil-bg-a-1"><i
                                            className="far fa-arrow-right"></i></button>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5 col-md-6 col-sm-12 mil-mb-60">
                            <div className="row">
                                <div className="col-6">
                                    <ul>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20"><a
                                            href="home-2.html">Home</a></li>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20"><a
                                            href="calculator.html">About</a></li>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20"><a
                                            href="contact.html">Contact</a></li>
                                    </ul>
                                </div>
                                <div className="col-6">
                                    <ul>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20"><a
                                            href="/regular">Basic Cleaning</a></li>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20"><a
                                            href="/deep">Deep Cleaning</a></li>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20"><a
                                            href="/moving">Move In/Out Cleaning</a></li>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20"><a
                                            href="/subscription">Cleaning Subscription</a></li>
                                    </ul>
                                </div>
                            </div>
=======
                    <div className="q-footer-main">
                        <div className="q-footer-brand">
                            <Link href="/" className="mil-logo mil-hover-bri-105 mil-logo-width" aria-label={`${site.name} home`}>
                                <Image src="/img/logo.png" alt={site.name} width={512} height={512} sizes="96px" style={{ width: '7.2rem', height: 'auto' }} />
                            </Link>
                            <p className="q-footer-wordmark">cleaningus.</p>
                            <p className="q-footer-blurb">Life&apos;s dirty. We get it. Home cleaning across Metro Vancouver, booked online in minutes.</p>
                            <Link href="/#booking" className="mil-btn mil-bg-a-1 mil-br-xl mil-hover-bri-105 mil-icon-btn">
                                Book a clean
                                <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                            </Link>
                            {social.length > 0 && (
                                <ul className="q-footer-social">
                                    {social.map((s) => (
                                        <li key={s.key}>
                                            <a href={site.social[s.key]} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                                                <Icon name={s.icon} />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <nav className="q-footer-col" aria-labelledby="footer-company">
                            <h2 id="footer-company" className="q-footer-title">Company</h2>
                            <ul>
                                <li><Link href="/">Home</Link></li>
                                <li><Link href="/about">About us</Link></li>
                                <li><Link href="/contact">Contact</Link></li>
                                <li><Link href="/#faq">FAQ</Link></li>
                            </ul>
                        </nav>
                        <nav className="q-footer-col" aria-labelledby="footer-services">
                            <h2 id="footer-services" className="q-footer-title">Services</h2>
                            <ul>
                                <li><Link href="/regular">Regular cleaning</Link></li>
                                <li><Link href="/deep">Deep cleaning</Link></li>
                                <li><Link href="/moving">Move in/out cleaning</Link></li>
                                <li><Link href="/subscription">Recurring plans</Link></li>
                            </ul>
                        </nav>
                        <nav className="q-footer-col" aria-labelledby="footer-areas">
                            <h2 id="footer-areas" className="q-footer-title">Where we clean</h2>
                            <ul>
                                {areas.map((area) => (
                                    <li key={area.slug}>
                                        <Link href={areaPath(area)}>{area.city}</Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                        <div className="q-footer-col">
                            <h2 className="q-footer-title">Office</h2>
                            <address>
                                <ul>
                                    <li className="q-footer-plain">
                                        {site.address.street},<br />
                                        {site.address.city}, {site.address.region} {site.address.postalCode}
                                    </li>
                                    <li><a href={site.phone.href} className="q-footer-phone">{site.phone.display}</a></li>
                                    <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
                                    <li className="q-footer-plain">{site.hours}</li>
                                </ul>
                            </address>
>>>>>>> Stashed changes
                        </div>
                    </div>
                    <div className="mil-dots"></div>
                    <div className="row mil-p-f-60 mil-sm-column-r">
                        <div className="col-lg-7 col-md-6 col-sm-12 mil-column mil-jcb mil-mb-60">
                            <ul className="mil-aic mil-mb-30">
                                <li className="mil-mr-20 mil-fs-20 mil-m-3">
                                    <a href="/" target="_blank" data-no-swup className="mil-hover-a-1">
                                        <i className="far fa-envelope"></i>
                                    </a>
                                </li>
                                <li className="mil-mr-20 mil-fs-20 mil-m-3">
                                    <a href="#." target="_blank" data-no-swup className="mil-hover-a-1">
                                        <i className="fa fa-facebook"></i>
                                    </a>
                                </li>
                                <li className="mil-mr-20 mil-fs-20 mil-m-3">
                                    <a href="#." target="_blank" data-no-swup className="mil-hover-a-1">
                                        <i className="far fa-instagram"></i>
                                    </a>
                                </li>
                                <li className="mil-fs-20 mil-m-3">
                                    <a href="#." target="_blank" data-no-swup className="mil-hover-a-1">
                                        <i className="far fa-tiktok"></i>
                                    </a>
                                </li>
                            </ul>
                            <ul className="mil-aic">
                                <li className="mil-hover-m-4 mil-mr-20">
                                    <a href="/privacy">Privacy Policy</a>
                                </li>
                                <li className="mil-hover-m-4 mil-mr-20">
                                    <a href="/terms">Terms and conditions</a>
                                </li>
                                <li className="mil-hover-m-4 mil-mr-20">
                                    <a href="/privacy#cookie">Cookie Policy</a>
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
                                    <p className="mil-up-text mil-a-1">+1 (888) 123-45678</p>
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