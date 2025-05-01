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
                            <div className="mil-jcs">
                                <Image
                                    src="/img/ui/icons/1.png"
                                    alt="icon"
                                    className="mil-card-icon mil-mr-30"
                                    width={48}
                                    height={48}
                                />
                                <h3 className="mil-fs-24 mil-lh-110">Window cleaning</h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-6 col-md-4 col-xl-3">
                        <div className="mil-service-card mil-bg-m-4 mil-br-md">
                            <div className="mil-jcs mil-aic">
                                <Image
                                    src="/img/ui/icons/2.png"
                                    alt="icon"
                                    className="mil-card-icon mil-mr-30"
                                    width={48}
                                    height={48}
                                />
                                <h3 className="mil-fs-24 mil-lh-110">Appliance Interior Cleaning</h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-6 col-md-4 col-xl-3">
                        <div className="mil-service-card mil-bg-m-4 mil-br-md">
                            <div className="mil-jcs mil-aic">
                                <Image
                                    src="/img/ui/icons/3.png"
                                    alt="icon"
                                    className="mil-card-icon mil-mr-30"
                                    width={48}
                                    height={48}
                                />
                                <h3 className="mil-fs-24 mil-lh-110">Pet Cleanup Service</h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-6 col-md-4 col-xl-3">
                        <div className="mil-service-card mil-bg-m-4 mil-br-md">
                            <div className="mil-jcs mil-aic">
                                <Image
                                    src="/img/ui/icons/4.png"
                                    alt="icon"
                                    className="mil-card-icon mil-mr-30"
                                    width={48}
                                    height={48}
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