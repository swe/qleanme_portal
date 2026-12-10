import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/content/site';
import { areaPath, areas } from '@/content/areas';
import FooterVideo from './FooterVideo';
import Icon from '@/components/icons/Icon';

const SOCIAL = [
    { key: 'instagram', label: 'Instagram', icon: 'instagram' },
    { key: 'facebook', label: 'Facebook', icon: 'facebook' },
    { key: 'tiktok', label: 'TikTok', icon: 'tiktok' },
] as const;

export default function Footer() {
    const social = SOCIAL.filter((s) => site.social[s.key]);
    const year = new Date().getFullYear();

    return (
        <footer>
            <div className="mil-footer-bg">
                <FooterVideo />
            </div>
            <div className="mil-footer-content q-footer">
                <div className="container">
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
                        </div>
                    </div>
                    <div className="mil-dots" aria-hidden="true"></div>
                    <div className="q-footer-bottom">
                        <p>&copy; {year} {site.legalName}</p>
                        <ul aria-label="Legal">
                            <li><Link href="/privacy">Privacy</Link></li>
                            <li><Link href="/terms">Terms</Link></li>
                            <li><Link href="/cookies">Cookies</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}
