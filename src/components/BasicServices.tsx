import Image from 'next/image';

export default function BasicServices() {
    return (
        <section className="mil-p-f-15" id="scroll">
            <div className="container">
                <div className="mil-section-title mil-mb-f">
                    <h2 className="mil-fs-36">Basic services</h2>
                    <div className="mil-dots"></div>
                    <b className="mil-fs-24">01</b>
                </div>
                <div className="row">
                    <div className="col-sm-6 col-xl-4 mil-mb-15">
                        <a href="/regular" className="mil-service-card mil-bg-m-4 mil-br-md">
                            <div className="row">
                                <div className="col-sm-7 mil-column mil-jcb">
                                    <div className="mil-title-with-icon">
                                        <Image
                                            src="/img/addons/RegularCleaning.png"
                                            alt="Regular cleaning"
                                            className="mil-service-title-icon"
                                            width={56}
                                            height={56}
                                        />
                                        <h3 className="mil-fs-30 mil-lh-110">Regular <br className="mil-sm-hidden"/>cleaning</h3>
                                    </div>
                                </div>
                                <div className="col-sm-5 mil-jce mil-sm-jcs">
                                    <span className="mil-m-1 mil-mb-30">from $49</span>
                                </div>
                                <div className="mil-dots mil-mb-30"></div>
                                <div className="col-sm-12">
                                    <ul className="mil-check-list mil-mb-40">
                                        <li>Dusting surfaces</li>
                                        <li>Vacuuming/mopping floors</li>
                                        <li>Kitchen surfaces cleaning</li>
                                        <li>Bathroom sanitizing</li>
                                        <li>Trash removal</li>
                                    </ul>
                                    <div className="mil-dots mil-mb-30"></div>
                                    <div>
                                        <div className="mil-btn mil-sm mil-bg-m-3 mil-br-xl mil-hover-bri-105 mil-hover-scale">Learn more</div>
                                    </div>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div className="col-sm-6 col-xl-4 mil-mb-15">
                        <a href="/deep" className="mil-service-card mil-bg-m-4 mil-br-md">
                            <div className="row">
                                <div className="col-sm-7 mil-column mil-jcb">
                                    <div className="mil-title-with-icon">
                                        <Image
                                            src="/img/addons/DeepCleaning.png"
                                            alt="Deep cleaning"
                                            className="mil-service-title-icon"
                                            width={56}
                                            height={56}
                                        />
                                        <h3 className="mil-fs-30 mil-lh-110">Deep <br className="mil-sm-hidden"/>cleaning</h3>
                                    </div>
                                </div>
                                <div className="col-sm-5 mil-jce mil-sm-jcs">
                                    <span className="mil-m-1 mil-mb-30">from $59</span>
                                </div>
                                <div className="mil-dots mil-mb-30"></div>
                                <div className="col-sm-12">
                                    <ul className="mil-check-list mil-mb-40">
                                        <li>Regular cleaning tasks</li>
                                        <li>Interior appliance cleaning</li>
                                        <li>Detailed bathroom cleaning</li>
                                        <li>Hard-to-reach areas</li>
                                        <li>Interior windows</li>
                                    </ul>
                                    <div className="mil-dots mil-mb-30"></div>
                                    <div>
                                        <div className="mil-btn mil-sm mil-bg-m-3 mil-br-xl mil-hover-bri-105 mil-hover-scale">Learn more</div>
                                    </div>
                                </div>
                            </div>
                        </a>
                    </div>
                    <div className="col-sm-6 col-xl-4 mil-mb-15">
                        <a href="/moving" className="mil-service-card mil-bg-m-4 mil-br-md">
                            <div className="row">
                                <div className="col-sm-7 mil-column mil-jcb">
                                    <div className="mil-title-with-icon">
                                        <Image
                                            src="/img/addons/MovingCleaning.png"
                                            alt="Move in/out cleaning"
                                            className="mil-service-title-icon"
                                            width={56}
                                            height={56}
                                        />
                                        <h3 className="mil-fs-30 mil-lh-110">Move in/out <br className="mil-sm-hidden"/>cleaning</h3>
                                    </div>
                                </div>
                                <div className="col-sm-5 mil-jce mil-sm-jcs">
                                    <span className="mil-m-1 mil-mb-30">from $59</span>
                                </div>
                                <div className="mil-dots mil-mb-30"></div>
                                <div className="col-sm-12">
                                    <ul className="mil-check-list mil-mb-40">
                                        <li>Complete deep cleaning</li>
                                        <li>Cabinet/drawer cleaning</li>
                                        <li>Thorough appliance cleaning</li>
                                        <li>Full surface sanitization</li>
                                        <li>Stain/odor removal</li>
                                    </ul>
                                    <div className="mil-dots mil-mb-30"></div>
                                    <div>
                                        <div className="mil-btn mil-sm mil-bg-m-3 mil-br-xl mil-hover-bri-105 mil-hover-scale">Learn more</div>
                                    </div>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}