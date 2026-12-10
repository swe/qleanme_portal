import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/content/site';
import { areaPath, areas } from '@/content/areas';
import FooterVideo from './FooterVideo';

const SOCIAL = [
    { key: 'instagram', label: 'Instagram', icon: 'fa-brands fa-instagram' },
    { key: 'facebook', label: 'Facebook', icon: 'fa-brands fa-facebook' },
    { key: 'tiktok', label: 'TikTok', icon: 'fa-brands fa-tiktok' },
] as const;

export default function Footer() {
    const social = SOCIAL.filter((s) => site.social[s.key]);
    const year = new Date().getFullYear();

    return (
        <footer>
            <div className="mil-footer-bg">
                <FooterVideo />
            </div>
            <div className="mil-footer-content">
                <div className="container">
                    <div className="row mil-p-f-60">
                        <div className="col-lg-6 col-md-6 col-sm-12 mil-mb-60">
                            <Link href="/" className="mil-logo mil-hover-bri-105 mil-mb-30 mil-logo-width" aria-label={`${site.name} home`}>
                                <Image src="/img/logo.png" alt={site.name} width={512} height={512} sizes="96px" style={{ width: '10rem', height: 'auto' }} />
                            </Link>
                            <p className="mil-fs-18 mil-lh-160 mil-mb-30 q-footer-blurb">Home cleaning across Metro Vancouver.</p>
                            <Link href="/#booking" className="mil-btn mil-bg-a-1 mil-br-xl mil-hover-bri-105 mil-icon-btn">
                                See your price
                                <i className="fa-solid fa-arrow-right mil-bg-m-1 mil-a-1" aria-hidden="true"></i>
                            </Link>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mil-mb-60">
                            <div className="row">
                                <nav className="col-6" aria-label="Footer">
                                    <ul>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20"><Link href="/">Home</Link></li>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20"><Link href="/about">About us</Link></li>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20"><Link href="/contact">Contact</Link></li>
                                        <li className="mil-fs-24 mil-fw-600 mil-m-3 mil-hover-a-1 mil-mb-20"><Link href="/#faq">FAQ</Link></li>
                                    </ul>
                                </nav>
                                <nav className="col-6" aria-label="Services">
                                    <ul>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20"><Link href="/regular">Regular cleaning</Link></li>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20"><Link href="/deep">Deep cleaning</Link></li>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20"><Link href="/moving">Move in/out cleaning</Link></li>
                                        <li className="mil-up-text mil-hover-m-4 mil-mb-20"><Link href="/subscription">Weekly plans</Link></li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                    <div className="mil-dots" aria-hidden="true"></div>
                    <nav className="q-footer-areas" aria-labelledby="footer-areas">
                        <h2 id="footer-areas" className="mil-fs-22 mil-fw-600 mil-m-3 mil-mb-20">
                            Where we clean
                        </h2>
                        <ul className="mil-aic">
                            {areas.map((area) => (
                                <li key={area.slug} className="mil-hover-m-4 mil-mr-20 mil-mb-10">
                                    <Link href={areaPath(area)}>{area.city}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="row mil-p-f-60 mil-sm-column-r">
                        <div className="col-lg-6 col-md-6 col-sm-12 mil-column mil-jcb mil-mb-60">
                            {social.length > 0 && (
                                <ul className="mil-aic mil-mb-30">
                                    {social.map((s) => (
                                        <li key={s.key} className="mil-mr-20 mil-fs-20 mil-m-3">
                                            <a href={site.social[s.key]} target="_blank" rel="noopener noreferrer" className="mil-hover-a-1" aria-label={s.label}>
                                                <i className={s.icon} aria-hidden="true"></i>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <ul className="mil-aic q-footer-legal">
                                <li className="mil-hover-m-4 mil-mr-20"><Link href="/privacy">Privacy</Link></li>
                                <li className="mil-hover-m-4 mil-mr-20"><Link href="/terms">Terms</Link></li>
                                <li className="mil-hover-m-4 mil-mr-20"><Link href="/cookies">Cookies</Link></li>
                            </ul>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12 mil-mb-60">
                            <address className="q-footer-contact">
                                <h2 className="mil-fs-22 mil-fw-600 mil-m-3 mil-mb-20">Office</h2>
                                <p className="mil-mb-20">
                                    {site.address.street},<br />
                                    {site.address.city}, {site.address.region} {site.address.postalCode}
                                </p>
                                <p className="mil-mb-10">
                                    <a href={site.phone.href} className="mil-up-text mil-a-1">{site.phone.display}</a>
                                </p>
                                <p className="mil-mb-10">
                                    <a href={`mailto:${site.email}`} className="mil-hover-a-1">{site.email}</a>
                                </p>
                                <p className="q-footer-hours">{site.hours}</p>
                            </address>
                        </div>
                    </div>
                    <div className="mil-dots" aria-hidden="true"></div>
                    <div className="mil-footer-bottom mil-aic mil-jcb">
                        <p>&copy; {year} {site.legalName}</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
