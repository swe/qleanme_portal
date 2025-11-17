import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import ScrollDownButton from '@/components/ScrollDownButton';
import RotatingCircleText from '@/components/RotatingCircleText';

export default function MovingPage() {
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
                                            <h1 className="mil-fs-100 mil-sm-fs-72 mil-lh-110">Move-Out</h1>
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
                            We know exactly what property managers, landlords, and real estate professionals expect. Years of experience working with rental properties have taught us every standard, requirement, and expectation in the industry.
                        </p>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20">
                            <strong>We know all the standards.</strong> Our team is thoroughly trained on property management requirements, lease agreement standards, and move-out inspection checklists. We understand what needs to be cleaned, how it should be cleaned, and what level of cleanliness is required to pass any inspection.
                        </p>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20">
                            <strong>We know what property managers expect.</strong> From kitchen appliances to bathroom fixtures, from floors to ceilings, from inside cabinets to behind appliances—we know every detail that property managers check during move-out inspections. Our comprehensive cleaning covers everything that matters.
                        </p>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20">
                            <strong>We know landlord requirements.</strong> Whether it&apos;s removing all personal items, cleaning inside all appliances, sanitizing all surfaces, or ensuring spotless condition of every room—we know exactly what landlords look for. Our service meets and exceeds these expectations every time.
                        </p>
                        <p className="mil-fs-20 mil-lh-160">
                            <strong>All we need from you:</strong> Just tell us the size and configuration of your apartment. We already know everything else that needs to be done. Trust us to handle every requirement, every standard, and every detail that property managers and landlords expect to see.
                        </p>
                    </div>
                    <div className="mil-features mil-bg-m-4 mil-br-md">
                        <div className="row">
                            <div className="col-lg-4 mil-tac mil-mb-60 mil-up">
                                <img src="/img/addons/DeepCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">We know all <br />property standards</h3>
                            </div>
                            <div className="col-lg-4 mil-tac mil-mb-60 mil-up">
                                <img src="/img/addons/RegularCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">We know what <br />managers expect</h3>
                            </div>
                            <div className="col-lg-4 mil-tac mil-mb-60 mil-up">
                                <img src="/img/addons/PetsCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Just tell us <br />size & layout</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* The Service Includes Section */}
            <div className="mil-p-f-15">
                <div className="container mil-p-0-f">
                    <div className="mil-section-title mil-mb-f mil-up">
                        <h2 className="mil-fs-36">The service includes:</h2>
                        <div className="mil-dots"></div>
                        <b className="mil-fs-24">02</b>
                    </div>
                    <div className="mil-includes mil-bg-m-4 mil-br-md mil-up">
                        <div className="row">
                            <div className="col-12 mil-tac">
                                <div className="mil-mb-40">
                                    <h2 className="mil-fs-48 mil-sm-fs-36 mil-lh-110 mil-mb-30">
                                        Complete Move-Out Apartment Cleaning
                                    </h2>
                                    <p className="mil-fs-24 mil-lh-160 mil-mb-30">
                                        We know all property manager standards, landlord requirements, and real estate professional expectations. 
                                        We know exactly what needs to be cleaned, sanitized, and prepared for inspection.
                                    </p>
                                    <p className="mil-fs-20 mil-lh-160">
                                        From kitchen to bathroom, from floors to ceilings, from inside appliances to behind furniture—we know every detail that property managers check. 
                                        We know what landlords expect. We know what real estate professionals require. 
                                        <strong> We know everything that needs to be done.</strong>
                                    </p>
                                    <p className="mil-fs-20 mil-lh-160 mil-mt-30">
                                        Just tell us the size and configuration of your apartment. We already know all the standards, all the requirements, and all the details. 
                                        Trust us to handle everything that property managers, landlords, and real estate professionals expect to see.
                                    </p>
                                </div>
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
                        beforeImage="/img/beforeafter/moving-before.png"
                        afterImage="/img/beforeafter/moving-after.png"
                        beforeAlt="Before move-out cleaning"
                        afterAlt="After move-out cleaning"
                    />
                </div>
            </div>

            <Footer />
        </main>
    );
}
