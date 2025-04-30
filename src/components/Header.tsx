import Link from "next/link";

export default function Header() {
    return (
        <header className="mil-top-panel">
            <div className="container">
                <div className="mil-tp-content">
                    <div className="mil-left">
                        <Link href="https://google.com/" className="mil-logo mil-hover-bri-105">
                            QleanMe
                        </Link>
                    </div>
                    <nav className="mil-main-menu">
                        <ul id="swupMenu" className="mil-menu-transition mil-aic mil-m-4">
                            <li className="mil-current">
                                <Link href="/">Home</Link>
                            </li>
                            <li className="mil-has-children">
                                <Link href="">Services</Link>
                                <ul>
                                    <li>
                                        <Link href="">Basic Services</Link>
                                    </li>
                                    <li>
                                        <Link href="">Additional Services</Link>
                                    </li>
                                    <li>
                                        <Link href="">Price Calculator</Link>
                                    </li>
                                    <li>
                                        <Link href="">Subscription</Link>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <Link href="/about">About</Link>
                            </li>
                            <li>
                                <Link href="/contact">Contact</Link>
                            </li>
                        </ul>
                    </nav>
                    <div className="mil-right mil-jce">
                        <div className="mil-tp-phone mil-aic mil-mr-60 mil-sm-mr-15">
                            <i className="far fa-mobile mil-icon mil-sm mil-bg-a-2 mil-m-4 mil-mr-15 mil-sm-hidden"></i>
                            <Link href="tel:+18881234567" className="mil-fw-600" data-no-swup>+1 (888) 123-4567</Link>
                        </div>
                        <Link href=""
                           className="mil-btn mil-lg mil-bg-a-1 mil-br-xl mil-hover-bri-105 mil-icon-btn mil-hover-scale mil-md-hidden"><span>Order cleaning</span><i
                            className="far fa-magic mil-bg-m-1 mil-a-1"></i></Link>
                        <div className="mil-menu-btn">
                            <span></span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}
