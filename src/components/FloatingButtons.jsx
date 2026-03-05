import { useState, useEffect } from 'react';

export default function FloatingButtons() {
    const [showScroll, setShowScroll] = useState(false);

    useEffect(() => {
        const handleScroll = () => setShowScroll(window.scrollY > 400);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Floating Call Button (Mobile) */}
            <a
                href="tel:09354154331"
                className="fixed bottom-6 right-6 z-40 md:hidden w-14 h-14 bg-brand-green rounded-full shadow-2xl shadow-brand-green/30 flex items-center justify-center text-white animate-pulse-glow hover:scale-110 transition-transform"
                aria-label="Call JITDC"
            >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            </a>

            {/* Viber Button */}
            <a
                href="viber://chat?number=+639354154331"
                className="fixed bottom-24 right-6 z-40 md:bottom-6 w-14 h-14 bg-[#7360f2] rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform"
                aria-label="Contact via Viber"
            >
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.6 4.4C17 2.8 14 1.5 12.1 1.5c-4.7 0-8.6 3.6-9 8.1-.1 1.5.2 2.9.8 4.2L2.5 21.5l7.9-1.4c1.2.5 2.5.7 3.7.7 4.7 0 8.6-3.6 9-8.1.3-2.9-.8-5.6-2.5-7.3zm-3.3 10.7c-.3.8-1.7 1.4-2.3 1.5-.6 0-1.1.3-3.6-.8-2-1-3.3-3.1-3.4-3.2-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.7 1.7.8 1.9c.1.1.1.3 0 .5-.1.1-.2.3-.3.4-.1.2-.3.3-.4.5-.2.1-.3.3-.1.6s.6 1 1.3 1.6c.9.8 1.7 1 1.9 1.2.3.1.4.1.6-.1.2-.2.6-.7.8-1 .2-.3.4-.2.6-.1l2 .9c.3.1.4.2.5.3.1.3.1.9-.2 1.6z" />
                </svg>
            </a>

            {/* Scroll to Top */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`fixed bottom-6 left-6 z-40 w-12 h-12 bg-brand-green/80 backdrop-blur-sm rounded-full shadow-xl flex items-center justify-center text-white hover:bg-brand-green transition-all duration-300 ${showScroll ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                    }`}
                aria-label="Scroll to top"
            >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
            </button>
        </>
    );
}
