'use client';

const ScrollDownButton = () => {
    const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const scrollElement = document.getElementById('scroll');
        if (scrollElement) {
            const offset = 100; // Отступ сверху
            const elementPosition = scrollElement.offsetTop;
            const offsetPosition = elementPosition - offset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <a 
            href="#scroll" 
            className="mil-bg-m-1 mil-a-1"
            onClick={handleScrollDown}
        >
            <i className="fa-solid fa-arrow-down"></i>
        </a>
    );
};

export default ScrollDownButton;

