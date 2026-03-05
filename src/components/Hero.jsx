import { useCountUp } from '../hooks/useCountUp';
import heroBg from '../assets/images/hero-bg.png';

const stats = [
    { end: 49, suffix: '+', label: 'Clients Served' },
    { end: 100, suffix: '+', label: 'Projects Done' },
    { end: 10, suffix: '+', label: 'Years in the Field' },
    { end: 100, suffix: '%', label: 'Permit Compliance' },
];

function StatCounter({ end, suffix, label }) {
    const [ref, count] = useCountUp(end, 2000);
    return (
        <div ref={ref} className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-black text-white">
                {count}
                <span className="text-brand-yellow">{suffix}</span>
            </div>
            <div className="text-gray-300 text-sm md:text-base mt-1 font-medium">{label}</div>
        </div>
    );
}

export default function Hero() {
    return (
        <section id="hero" className="relative h-screen min-h-[600px] overflow-hidden bg-charcoal">
            {/* Video Background wrapper */}
            <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
                <iframe
                    src="https://www.youtube.com/embed/ugfVRz1NXX8?autoplay=1&mute=1&controls=0&loop=1&playlist=ugfVRz1NXX8&rel=0&showinfo=0&iv_load_policy=3&modestbranding=1&start=15"
                    className="absolute top-1/2 left-1/2 min-w-full min-h-full w-[300%] h-[300%] lg:w-[115%] lg:h-[115%] -translate-x-1/2 -translate-y-1/2 object-cover aspect-video"
                    allow="autoplay; encrypted-media"
                    loading="eager"
                />
                <div className="absolute inset-0 bg-black/60 lg:bg-gradient-to-b lg:from-charcoal/80 lg:via-charcoal/50 lg:to-charcoal/90" />
            </div>

            <div className="relative z-10 h-full max-w-site mx-auto px-4 md:px-8 flex items-center justify-center">
                <div className="w-full px-6 text-center">
                    <div className="max-w-4xl mx-auto">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 mb-10 transform hover:scale-105 transition-transform duration-300">
                            <span className="text-brand-yellow text-sm">★★★★★</span>
                            <span className="text-white text-sm font-bold uppercase tracking-widest">5.0 Verified Rating</span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-white mb-10">
                            Manila Demolition <br className="hidden md:block" />
                            <span className="text-brand-yellow">Contractor&nbsp;</span>
                        </h1>

                        {/* Subtext */}
                        <p className="text-xl md:text-2xl text-gray-200 leading-relaxed max-w-2xl mx-auto mb-12 font-medium">
                            Professional House Demolition, Commercial Teardowns, And Interior Stripping. We Handle All Permits So You Don't Have To.
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <a href="#contact" className="btn-secondary text-lg py-5 px-12 shadow-2xl shadow-brand-green/20">
                                Get A Free Quote
                            </a>
                            <a href="tel:09354154331" className="btn-outline-white text-lg py-5 px-12">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                0935 415 4331
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
