export default function About() {
    return (
        <section className="mil-p-0-15">
            <div className="container">
                <div className="mil-section-title mil-mb-f">
                    <h2 className="mil-fs-36">A little bit about us</h2>
                    <div className="mil-dots"></div>
                    <b className="mil-fs-24">04</b>
                </div>
                <div className="row">
                    <div className="col-md-6 col-xl-4 mil-mb-15">
                        <div className="mil-about-box mil-br-md">
                            <img src="img/a1.jpg" alt="cover" className="mil-box-cover mil-scale-img"
                                 data-value-1="1.2" data-value-2="1"/>
                        </div>
                    </div>
                    <div className="col-md-6 col-xl-4 mil-mb-15">
                        <div className="mil-about-box mil-br-md mil-bg-m-1">
                            <img src="img/bg-i1.png" alt="icons"
                                 className="mil-box-icons mil-opacity-05 mil-parallax-img" data-value-1="0"
                                 data-value-2="-60"/>
                            <div className="mil-box-content mil-column mil-jcb mil-tar">
                                <ul className="mil-users-inline mil-dark-border mil-sm mil-jce mil-mb-20">
                                    <li><img src="img/users/1.jpg" alt="User"/></li>
                                    <li><img src="img/users/2.jpg" alt="User"/></li>
                                    <li><img src="img/users/3.jpg" alt="User"/></li>
                                    <li><img src="img/users/4.jpg" alt="User"/></li>
                                </ul>
                                <div>
                                    <div className="mil-fs-72 mil-fw-600 mil-m-3 mil-mb-20"><span
                                        className="mil-counter"
                                        data-number="900">900</span><span
                                        className="mil-a-1">+</span></div>
                                    <p className="mil-fs-20 mil-m-3 mil-opacity-4">Satisfied customers a year, <br/>and
                                        this is just the first year!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-xl-4 mil-mb-15">
                        <div className="mil-about-box mil-br-md">
                            <img src="img/a2.jpg" alt="cover" className="mil-box-cover mil-scale-img"
                                 data-value-1="1.2" data-value-2="1"/>
                        </div>
                    </div>
                    <div className="col-md-6 col-xl-4 mil-mb-15">
                        <div className="mil-about-box mil-br-md mil-bg-a-2">
                            <div className="mil-box-content mil-column mil-jcb">
                                <p className="mil-fs-38 mil-fw-600 mil-m-4"><span className="mil-counter"
                                                                                  data-number="10">10</span> years
                                    of <br/>international experience in <br/>cleaning.</p>
                                <div>
                                    <p className="mil-fs-20 mil-m-3 mil-opacity-7">As many as 10 years of reliability
                                        and
                                        professionalism</p>
                                </div>
                                <div className="mil-bg-number mil-scale-img" data-value-1="1.2" data-value-2="1">10
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-xl-4 mil-mb-15 mil-relative">
                        <div className="mil-about-box mil-br-md">
                            <img src="img/a3.jpg" alt="cover" className="mil-box-cover mil-scale-img mil-object-bottom"
                                 data-value-1="1.2" data-value-2="1"/>
                        </div>
                        <img src="img/s1.png" alt="star" className="mil-deco-star"/>
                    </div>
                    <div className="col-md-6 col-xl-4 mil-mb-15">
                        <div className="mil-about-box mil-br-md mil-bg-a-1">
                            <img src="img/bg-i2.png" alt="icons" className="mil-box-icons mil-scale-img additionalImgTest"
                                 data-value-1="1.3" data-value-2="1"/>
                            <div className="mil-box-content mil-column mil-jcb">
                                <p className="mil-fs-38 mil-fw-600 mil-m-1">We clean with <br/> the environment <br/>in
                                    mind</p>
                                <div>
                                    <p className="mil-fs-20 mil-m-1">We use only professional and <br/>ecological
                                        household chemicals <br/>and materials.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
</section>
)
}