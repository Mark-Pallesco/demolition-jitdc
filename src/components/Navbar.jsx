import { useState, useEffect } from 'react';
import logo from '../assets/images/jitdc-logo.png';

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Quote', href: '#quote-calculator' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLinkClick = () => setIsMobileOpen(false);

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg py-3"
        >
            <div className="max-w-site mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between">
                    <a href="#" className="relative z-50 flex items-center gap-2 group">
                        <img src={logo} alt="JITDC Logo" className="h-10 md:h-12 w-auto transition-transform group-hover:scale-105" />
                        <span className="font-black text-2xl tracking-tighter text-charcoal">JITDC</span>
                    </a>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map(link => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm font-black uppercase tracking-widest text-charcoal transition-all hover:text-brand-green"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a href="#contact" className="btn-primary text-xs py-3 px-8 transform-none hover:scale-105 shadow-xl shadow-brand-green/20">
                            Get Quote
                        </a>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden p-2 relative z-50 text-charcoal"
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {isMobileOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-white transition-all duration-500 ease-in-out md:hidden ${isMobileOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full pt-32 px-10 gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={handleLinkClick}
                            className="text-4xl font-black text-charcoal hover:text-brand-green transition-colors tracking-tighter"
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className="mt-auto pb-20 space-y-6">
                        <a href="tel:09354154331" className="flex items-center gap-4 group">
                            <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <span className="text-xl font-black text-charcoal">0935 415 4331</span>
                        </a>
                        <a href="#contact" onClick={handleLinkClick} className="btn-primary w-full py-5 text-center justify-center text-lg">
                            Request Quote
                        </a>
                    </div>
                </div>
            </div>
        </nav >
    );
}
