export default function Preloader() {
    return (
        <div className="mil-preloader-frame">
            <div className="mil-preloader-content">
                <img src="/img/QleanLogo.png" alt="logo"/>
                <div className="mil-preloader">
                    <div className="mil-preload-line"></div>
                </div>
                <div className="mil-fs-18 mil-pre-text mil-m-1 mil-fw-600">loading: <span className="mil-percent">00</span> %
                </div>
            </div>
        </div>
    )
}