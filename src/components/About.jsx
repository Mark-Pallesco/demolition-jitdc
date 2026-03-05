import { useScrollAnimation } from '../hooks/useScrollAnimation';
import aboutImg from '../assets/images/about-team.png';

export default function About() {
    const [ref, isVisible] = useScrollAnimation(0.1);

    return (
        <section id="about" className="py-20 md:py-28 bg-white overflow-hidden" ref={ref}>
            <div className="max-w-site mx-auto px-4 md:px-8">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    {/* Image */}
                    <div
                        className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                            }`}
                    >
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-brand-green/5 rounded-2xl transform -rotate-1 group-hover:rotate-0 transition-transform duration-500" />
                            <img
                                src={aboutImg}
                                alt="JITDC crew on a demolition site in Manila"
                                className="relative w-full h-[300px] md:h-[500px] object-cover rounded-xl shadow-2xl"
                                loading="lazy"
                            />
                            {/* Overlapping stat card */}
                            <div className="absolute -bottom-4 right-4 md:-bottom-6 md:right-10 bg-brand-green text-white rounded-lg px-4 py-3 md:px-6 md:py-4 shadow-xl">
                                <div className="text-xl md:text-2xl font-black">10+ Yrs</div>
                                <div className="text-[10px] md:text-sm text-green-100 whitespace-nowrap uppercase tracking-widest">Manila Experience</div>
                            </div>
                        </div>
                    </div>

                    {/* Text */}
                    <div
                        className={`transition-all duration-700 delay-150 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                            }`}
                    >
                        <div className="max-w-2xl mb-12">
                            <p className="text-brand-green font-black text-sm uppercase tracking-[0.2em] mb-6">
                                Who We Are
                            </p>
                            <h2 className="text-charcoal mb-8">
                                A Local Demolition Crew Based In&nbsp;Manila.
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                From Residential Teardowns To Complex Commercial Gutting, We Deliver Clean Sites On Schedule. Explore Our Recent Work and Technical Approaches.
                            </p>
                        </div>
                        <div className="space-y-6 text-gray-700 text-lg leading-relaxed max-w-xl">
                            <p>
                                JITDC Started As A Small Crew Doing House Teardowns Around San Andres Bukid and Santa Ana.
                                Today, We Are A Highly Specialized Demolition Contractor Handling Residential, Commercial,
                                and Industrial Jobs Across All 16 Cities of Metro Manila.
                            </p>
                            <p>
                                We Handle Every Detail — From Barangay Clearances To Building Permits. Our Foreman Keeps You Updated With Daily Progress Photos Via Viber.
                            </p>
                            <p className="font-bold text-charcoal">
                                Transparent Pricing. No Hidden Charges. We Provide Firm Quotes and Stick To Them, Ensuring Your Project Stays On Budget.
                            </p>
                        </div>

                        {/* Location */}
                        <div className="mt-10 pt-10 border-t border-gray-100 flex items-center gap-6">
                            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-brand-green shrink-0">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <div className="font-black text-charcoal text-sm uppercase tracking-widest">Office & Yard</div>
                                <div className="text-gray-500 text-sm mt-1">
                                    1900 Sagrada Familia, San Andres Bukid, Manila 1009
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
