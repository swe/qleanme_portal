import Image from 'next/image';

export default function AdditionalServices() {
    return (
        <section className="mil-p-0-15 mil-relative">
            <Image
                src="/img/bg.png"
                alt="background"
                className="mil-bg"
                style={{ top: '-10rem' }}
                width={1920}
                height={1080}
                priority
            />
            <div className="container">
                <div className="mil-section-title mil-mb-f">
                    <h2 className="mil-fs-36">Additional services</h2>
                    <div className="mil-dots"></div>
                    <b className="mil-fs-24">02</b>
                </div>
                <div className="row g-4">
                    <div className="col-sm-6 col-md-4 col-xl-3">
                        <div className="mil-service-card mil-bg-m-4 mil-br-md">
                            <div className="mil-jcs mil-aic">
                                <Image
                                    src="/img/addons/WashWindows.png"
                                    alt="Window cleaning"
                                    className="mil-card-icon mil-mr-30"
                                    width={60}
                                    height={60}
                                />
                                <h3 className="mil-fs-24 mil-lh-110">Window cleaning</h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-6 col-md-4 col-xl-3">
                        <div className="mil-service-card mil-bg-m-4 mil-br-md">
                            <div className="mil-jcs mil-aic">
                                <Image
                                    src="/img/addons/AppliancesCleaning.png"
                                    alt="Appliance cleaning"
                                    className="mil-card-icon mil-mr-30"
                                    width={60}
                                    height={60}
                                />
                                <h3 className="mil-fs-24 mil-lh-110">Appliance Interior Cleaning</h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-6 col-md-4 col-xl-3">
                        <div className="mil-service-card mil-bg-m-4 mil-br-md">
                            <div className="mil-jcs mil-aic">
                                <Image
                                    src="/img/addons/PetsCleaning.png"
                                    alt="Pet cleaning"
                                    className="mil-card-icon mil-mr-30"
                                    width={60}
                                    height={60}
                                />
                                <h3 className="mil-fs-24 mil-lh-110">Pet Cleanup Service</h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-6 col-md-4 col-xl-3">
                        <div className="mil-service-card mil-bg-m-4 mil-br-md">
                            <div className="mil-jcs mil-aic">
                                <Image
                                    src="/img/addons/More.png"
                                    alt="More services"
                                    className="mil-card-icon mil-mr-30"
                                    width={60}
                                    height={60}
                                />
                                <h3 className="mil-fs-24 mil-lh-110">And more to go...</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}