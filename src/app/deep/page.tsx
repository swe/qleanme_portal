import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import ScrollDownButton from '@/components/ScrollDownButton';
import RotatingCircleText from '@/components/RotatingCircleText';

export default function DeepPage() {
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
                                            <h1 className="mil-fs-100 mil-sm-fs-72 mil-lh-110">Deep</h1>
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
                            Deep cleaning is a comprehensive service that goes far beyond regular maintenance. Our expert team delivers exceptional results through meticulous attention to detail, advanced cleaning techniques, and a commitment to transforming your living space.
                        </p>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20">
                            Our highly trained professionals specialize in deep cleaning services, tackling areas that regular cleaning often overlooks. With specialized equipment and advanced techniques, we reach into every nook and cranny, ensuring that even the most hidden spaces receive thorough attention.
                        </p>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20">
                            We use premium eco-friendly cleaning products and professional-grade disinfectants that effectively eliminate bacteria, mold, and allergens. Our deep cleaning process includes sanitization and sterilization, creating a healthier environment for you and your family.
                        </p>
                        <p className="mil-fs-20 mil-lh-160">
                            Every deep cleaning service includes a comprehensive quality inspection, and we guarantee complete satisfaction. Our insured and bonded team provides you with absolute confidence, knowing that your home is receiving the most thorough cleaning service available.
                        </p>
                    </div>
                    <div className="mil-features mil-bg-m-4 mil-br-md">
                        <div className="row">
                            <div className="col-lg-4 mil-tac mil-mb-60 mil-up">
                                <img src="/img/addons/DeepCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Specialized <br />deep cleaning experts</h3>
                            </div>
                            <div className="col-lg-4 mil-tac mil-mb-60 mil-up">
                                <img src="/img/addons/RegularCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Premium eco-friendly <br />products & sterilization</h3>
                            </div>
                            <div className="col-lg-4 mil-tac mil-mb-60 mil-up">
                                <img src="/img/addons/PetsCleaning.png" alt="icon" className="mil-card-icon mil-mb-30" />
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110">Comprehensive quality <br />guarantee</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cleaning Process Section */}
            <div className="mil-p-f-15">
                <div className="container">
                    <div className="mil-section-title mil-mb-f mil-up">
                        <h2 className="mil-fs-36">Deep Cleaning Process</h2>
                        <div className="mil-dots"></div>
                        <b className="mil-fs-24">02</b>
                    </div>
                    <div className="row">
                        <div className="col-md-6 col-lg-3 mil-mb-15 mil-up">
                            <div className="mil-step-card mil-step-line mil-bg-m-4 mil-br-md">
                                <div className="mil-fs-40 mil-ff-3 mil-a-2 mil-mb-20">01</div>
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110 mil-mb-15">Initial Assessment <br />& Preparation</h3>
                                <p>We conduct a thorough inspection of your space, identifying areas requiring special attention and preparing all specialized equipment and premium cleaning supplies.</p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 mil-mb-15 mil-up">
                            <div className="mil-step-card mil-step-line mil-bg-m-4 mil-br-md">
                                <div className="mil-fs-40 mil-ff-3 mil-a-2 mil-mb-20">02</div>
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110 mil-mb-15">Deep Surface <br />Cleaning</h3>
                                <p>Intensive cleaning of all surfaces: removing built-up grime, dusting hard-to-reach areas, deep vacuuming, steam cleaning carpets, and thorough floor scrubbing.</p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 mil-mb-15 mil-up">
                            <div className="mil-step-card mil-step-line mil-bg-m-4 mil-br-md">
                                <div className="mil-fs-40 mil-ff-3 mil-a-2 mil-mb-20">03</div>
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110 mil-mb-15">Intensive Kitchen <br />& Bathroom</h3>
                                <p>Deep sanitization of kitchen appliances inside and out, degreasing of all surfaces, intensive bathroom scrubbing, grout cleaning, and mold removal.</p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 mil-mb-15 mil-up">
                            <div className="mil-step-card mil-bg-m-4 mil-br-md">
                                <div className="mil-fs-40 mil-ff-3 mil-a-2 mil-mb-20">04</div>
                                <h3 className="mil-fs-30 mil-mb-20 mil-lh-110 mil-mb-15">Final Sanitization <br />& Inspection</h3>
                                <p>Complete sterilization, final quality check, window cleaning, and a detailed walkthrough to ensure every area meets our deep cleaning standards.</p>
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
                                    <li className="mil-fs-20 mil-mb-15">Deep dusting of all surfaces including high areas (ceiling fans, light fixtures, tops of cabinets)</li>
                                    <li className="mil-fs-20 mil-mb-15">Intensive cleaning of all mirrors and glass surfaces (windows, glass doors, partitions)</li>
                                    <li className="mil-fs-20 mil-mb-15">Thorough wiping of all doors, handles, door frames, and light switches</li>
                                    <li className="mil-fs-20 mil-mb-15">Deep vacuuming of carpets, rugs, and upholstery with specialized attachments</li>
                                    <li className="mil-fs-20 mil-mb-15">Steam cleaning of hard floors and intensive mopping</li>
                                    <li className="mil-fs-20 mil-mb-15">Deep cleaning of kitchen surfaces, backsplash, and removing built-up grease</li>
                                    <li className="mil-fs-20 mil-mb-15">Interior and exterior cleaning of all household appliances (oven, refrigerator, dishwasher, microwave)</li>
                                </ul>
                            </div>
                            <div className="col-lg-4">
                                <ul className="mil-check-list mil-has-last-space">
                                    <li className="mil-fs-20 mil-mb-15">Intensive cleaning and sanitization of kitchen sink, faucet, and garbage disposal</li>
                                    <li className="mil-fs-20 mil-mb-15">Deep cleaning of kitchen cabinet interiors and exteriors</li>
                                    <li className="mil-fs-20 mil-mb-15">Complete dishwashing and organization of kitchenware</li>
                                    <li className="mil-fs-20 mil-mb-15">Intensive cleaning, sanitization, and disinfection of all bathroom fixtures</li>
                                    <li className="mil-fs-20 mil-mb-15">Deep scrubbing of bathroom tiles, grout cleaning, and mold removal</li>
                                    <li className="mil-fs-20 mil-mb-15">Thorough cleaning of all mirrors, glass partitions, and shower doors</li>
                                    <li className="mil-fs-20 mil-mb-15">Complete trash removal and replacement of all trash bags</li>
                                </ul>
                            </div>
                            <div className="col-lg-4">
                                <ul className="mil-check-list mil-has-last-space">
                                    <li className="mil-fs-20 mil-mb-15">Deep cleaning of baseboards, crown molding, and window sills</li>
                                    <li className="mil-fs-20 mil-mb-15">Intensive cleaning of light fixtures and ceiling corners</li>
                                    <li className="mil-fs-20 mil-mb-15">Deep cleaning of vents, air registers, and filters</li>
                                    <li className="mil-fs-20 mil-mb-15">Thorough cleaning of all switches, outlets, and electrical covers</li>
                                    <li className="mil-fs-20 mil-mb-15">Deep cleaning inside closets and organizing items</li>
                                    <li className="mil-fs-20 mil-mb-15">Complete bed linen change and deep cleaning of bedroom areas (upon request)</li>
                                    <li className="mil-fs-20 mil-mb-15">Interior window cleaning and window frame deep cleaning</li>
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
                        <b className="mil-fs-24">04</b>
                    </div>
                    <BeforeAfterSlider 
                        beforeImage="/img/a1.jpg"
                        afterImage="/img/a2.jpg"
                        beforeAlt="Before deep cleaning"
                        afterAlt="After deep cleaning"
                    />
                </div>
            </div>

            <Footer />
        </main>
    );
}
