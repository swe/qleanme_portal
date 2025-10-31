import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import ScrollDownButton from '@/components/ScrollDownButton';
import RotatingCircleText from '@/components/RotatingCircleText';

export default function RegularPage() {
    return (
        <main>
            <Header />
            
            {/* Hero Section */}
            <div className="mil-hero-inner mil-relative" id="top">
                <img src="/img/bg.png" alt="background" className="mil-bg" style={{ top: 0 }} />
                <div className="container mil-column mil-jcb mil-h-100">
                    <div className="row mil-jcb mil-h-100">
                        <div className="col-lg-7 mil-mb-60">
                            <div className="mil-main-title mil-jcc mil-ais mil-column">
                                <div className="mil-column mil-sm-mb-0 mil-w-100">
                                    <div className="mil-aic">
                                        <div className="mil-word-frame">
                                            <svg width="89" height="89" viewBox="0 0 89 89" fill="none" xmlns="http://www.w3.org/2000/svg" className="mil-text-star" style={{ top: '-15%', right: '-15%' }}>
                                                <rect x="42.1406" y="13.0017" width="3.46874" height="62.7841" fill="#F6D62D"/>
                                                <rect x="13.0078" y="45.2607" width="3.46874" height="62.7841" transform="rotate(-90 13.0078 45.2607)" fill="#F6D62D"/>
                                                <rect x="21.5859" y="22.8096" width="3.46874" height="62.7841" transform="rotate(-45 21.5859 22.8096)" fill="#F6D62D"/>
                                                <rect x="22.8125" y="67.2046" width="3.46874" height="62.7841" transform="rotate(-135 22.8125 67.2046)" fill="#F6D62D"/>
                                            </svg>
                                            <h1 className="mil-fs-100 mil-sm-fs-72 mil-lh-110">Regular</h1>
                                        </div>
                                    </div>
                                    <div className="mil-word-frame mil-mb-40">
                                        <h1 className="mil-fs-100 mil-sm-fs-72 mil-lh-110">
                                            <img src="/img/hero-img.jpg" alt="image" className="mil-text-image mil-long" /> Cleaning
                                        </h1>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mil-column col-lg-5 mil-jcb mil-aie mil-sm-ais mil-mb-60">
                            <div className="mil-circle-text-position">
                                <RotatingCircleText />
                                <ScrollDownButton />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div id="scroll">
                <div className="container">
                    <div className="mil-section-title mil-mb-f mil-up">
                        <h2 className="mil-fs-36">Why choose us</h2>
                        <div className="mil-dots"></div>
                        <b className="mil-fs-24">01</b>
                    </div>
                    <div className="mil-mb-60 mil-up">
                        <p className="mil-fs-24 mil-lh-160 mil-mb-30">
                            We understand that choosing a cleaning service is an important decision for your home and family. That&apos;s why we&apos;ve built our reputation on three core principles that set us apart in the industry.
                        </p>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20">
                            Our experienced and professional team undergoes rigorous training to ensure every corner of your home receives the attention it deserves. We bring years of combined expertise to every cleaning session, understanding that each home is unique and requires a personalized approach.
                        </p>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20">
                            Environmental responsibility is at the heart of our service. We use only eco-friendly cleaning products that are safe for your family, pets, and the environment. These professional-grade solutions effectively remove dirt and bacteria while protecting your surfaces and indoor air quality.
                        </p>
                        <p className="mil-fs-20 mil-lh-160">
                            Quality and safety are non-negotiable. Every cleaning visit includes a thorough quality check, and we stand behind our work with a satisfaction guarantee. Our comprehensive insurance coverage and bonded team provide you with complete peace of mind, knowing your home is in trusted hands.
                        </p>
                    </div>
                    <div className="mil-features mil-bg-m-4 mil-br-md">
                        <div className="row">
                            <div className="col-lg-4 mil-tac mil-mb-60 mil-up">
                                <img src="/img/addons/RegularCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Experienced and <br />professional team</h3>
                            </div>
                            <div className="col-lg-4 mil-tac mil-mb-60 mil-up">
                                <img src="/img/addons/DeepCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Eco-friendly <br />cleaning products</h3>
                            </div>
                            <div className="col-lg-4 mil-tac mil-mb-60 mil-up">
                                <img src="/img/addons/PetsCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Quality and <br />safety guarantee</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cleaning Process Section */}
            <div className="mil-p-f-15">
                <div className="container">
                    <div className="mil-section-title mil-mb-f mil-up">
                        <h2 className="mil-fs-36">Cleaning Process</h2>
                        <div className="mil-dots"></div>
                        <b className="mil-fs-24">02</b>
                    </div>
                    <div className="row">
                        <div className="col-md-6 col-lg-3 mil-mb-15 mil-up">
                            <div className="mil-step-card mil-step-line mil-bg-m-4 mil-br-md">
                                <div className="mil-fs-40 mil-ff-3 mil-a-2 mil-mb-20">01</div>
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110 mil-mb-15">Preparation <br />& Setup</h3>
                                <p>Our team arrives with all necessary equipment and eco-friendly cleaning supplies, ready to work efficiently.</p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 mil-mb-15 mil-up">
                            <div className="mil-step-card mil-step-line mil-bg-m-4 mil-br-md">
                                <div className="mil-fs-40 mil-ff-3 mil-a-2 mil-mb-20">02</div>
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110 mil-mb-15">General <br />Cleaning</h3>
                                <p>We systematically clean all rooms: dusting surfaces, vacuuming carpets, mopping floors, and organizing spaces.</p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 mil-mb-15 mil-up">
                            <div className="mil-step-card mil-step-line mil-bg-m-4 mil-br-md">
                                <div className="mil-fs-40 mil-ff-3 mil-a-2 mil-mb-20">03</div>
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110 mil-mb-15">Kitchen & <br />Bathroom</h3>
                                <p>Deep cleaning of kitchen surfaces, appliances, and bathroom fixtures with proper sanitization and disinfection.</p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 mil-mb-15 mil-up">
                            <div className="mil-step-card mil-bg-m-4 mil-br-md">
                                <div className="mil-fs-40 mil-ff-3 mil-a-2 mil-mb-20">04</div>
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110 mil-mb-15">Final Polish <br />& Completion</h3>
                                <p>Final touches, trash removal, and a quick walkthrough to ensure everything is spotless and organized.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* The Service Includes Section */}
            <div>
                <div className="container mil-p-0-f">
                    <div className="mil-section-title mil-mb-f mil-up">
                        <h2 className="mil-fs-36">The service includes:</h2>
                        <div className="mil-dots"></div>
                        <b className="mil-fs-24">03</b>
                    </div>
                    <div className="mil-includes mil-bg-m-4 mil-br-md mil-up">
                        <div className="row">
                            <div className="col-lg-4">
                                <ul className="mil-check-list mil-has-last-space">
                                    <li className="mil-fs-20 mil-mb-15">Dusting all accessible surfaces (furniture, windowsills, appliances)</li>
                                    <li className="mil-fs-20 mil-mb-15">Cleaning mirrors and glass surfaces</li>
                                    <li className="mil-fs-20 mil-mb-15">Wiping doors, handles, and light switches</li>
                                    <li className="mil-fs-20 mil-mb-15">Vacuuming carpets and floors</li>
                                    <li className="mil-fs-20 mil-mb-15">Wet mopping floors</li>
                                    <li className="mil-fs-20 mil-mb-15">Cleaning kitchen surfaces and backsplash</li>
                                    <li className="mil-fs-20 mil-mb-15">Wiping external surfaces of household appliances</li>
                                </ul>
                            </div>
                            <div className="col-lg-4">
                                <ul className="mil-check-list mil-has-last-space">
                                    <li className="mil-fs-20 mil-mb-15">Cleaning kitchen sink and faucet</li>
                                    <li className="mil-fs-20 mil-mb-15">Wiping exterior of kitchen cabinet doors</li>
                                    <li className="mil-fs-20 mil-mb-15">Washing dishes (moderate amount)</li>
                                    <li className="mil-fs-20 mil-mb-15">Cleaning and disinfecting toilet, sink, bathtub or shower</li>
                                    <li className="mil-fs-20 mil-mb-15">Wiping bathroom fixtures and tiles</li>
                                    <li className="mil-fs-20 mil-mb-15">Cleaning mirrors and glass partitions in bathroom</li>
                                    <li className="mil-fs-20 mil-mb-15">Trash removal and bag replacement</li>
                                </ul>
                            </div>
                            <div className="col-lg-4">
                                <ul className="mil-check-list mil-has-last-space">
                                    <li className="mil-fs-20 mil-mb-15">Neat arrangement of items and tidying up</li>
                                    <li className="mil-fs-20 mil-mb-15">Bed linen change (upon request)</li>
                                    <li className="mil-fs-20 mil-mb-15">Baseboard cleaning</li>
                                    <li className="mil-fs-20 mil-mb-15">Door and handle wiping</li>
                                    <li className="mil-fs-20 mil-mb-15">Cleaning light switches and outlets</li>
                                    <li className="mil-fs-20 mil-mb-15">Clothes ironing (upon request)</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Before/After Section */}
            <div>
                <div className="container mil-p-0-f">
                    <div className="mil-section-title mil-mb-f mil-up">
                        <h2 className="mil-fs-36">Results of our work</h2>
                        <div className="mil-dots"></div>
                        <b className="mil-fs-24">03</b>
                    </div>
                    <BeforeAfterSlider 
                        beforeImage="/img/a1.jpg"
                        afterImage="/img/a2.jpg"
                        beforeAlt="Before cleaning"
                        afterAlt="After cleaning"
                    />
                </div>
            </div>

            <Footer />
        </main>
    );
}
