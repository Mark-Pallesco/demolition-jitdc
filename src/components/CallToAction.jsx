import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function CallToAction() {
    const [ref, isVisible] = useScrollAnimation(0.2);

    return (
        <section ref={ref} className="relative py-24 md:py-32 overflow-hidden bg-white">
            <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 60L60 0' stroke='%23000' stroke-width='1'/%3E%3C/svg%3E")`,
            }} />

            <div className="relative max-w-site mx-auto px-4 md:px-8 text-center">
                <h2 className={`text-charcoal mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    Ready To Clear Your Site?
                </h2>
                <p className={`text-xl text-gray-600 mb-12 max-w-2xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    Professional Demolition, Permit Handling, And Full Site Clearing. Let's Discuss Your Timeline.
                </p>
                <div className={`flex flex-col sm:flex-row items-center justify-center gap-6 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    <a href="tel:09354154331"
                        className="btn-secondary w-full sm:w-auto py-5 px-12 text-lg shadow-xl">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        Call 0935 415 4331
                    </a>
                    <a href="#contact"
                        className="btn-outline w-full sm:w-auto py-5 px-12 text-lg">
                        Send A Message
                    </a>
                </div>
            </div>
        </section>
    );
}
