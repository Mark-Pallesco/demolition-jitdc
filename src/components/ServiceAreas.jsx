import { useScrollAnimation } from '../hooks/useScrollAnimation';

const areas = [
    { name: 'Manila', primary: true },
    { name: 'Santa Ana', primary: true },
    { name: 'Quezon City', primary: false },
    { name: 'Makati', primary: false },
    { name: 'Pasay', primary: false },
    { name: 'Taguig', primary: false },
    { name: 'Nearby provinces', primary: false },
];

export default function ServiceAreas() {
    const [ref, isVisible] = useScrollAnimation(0.1);

    return (
        <section className="py-20 md:py-28 bg-light-gray" ref={ref}>
            <div className="max-w-site mx-auto px-4 md:px-8">
                <div className="grid lg:grid-cols-12 gap-10 items-start">
                    <div className={`lg:col-span-7 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                        <div className="rounded-xl overflow-hidden shadow-lg h-[350px] md:h-[420px]">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61768.89658328!2d120.96!3d14.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c9d3b0b0b0b1%3A0x3b0b0b0b0b0b0b0b!2sManila%2C%20Metro%20Manila!5e0!3m2!1sen!2sph!4v1709000000000"
                                className="w-full h-full border-0"
                                allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                                title="JITDC service areas in Metro Manila" />
                        </div>
                    </div>

                    <div className={`lg:col-span-5 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                        <p className="text-brand-green font-bold text-sm uppercase tracking-widest mb-3">Where We Work</p>
                        <h2 className="text-3xl md:text-5xl font-black text-charcoal leading-tight mb-3">
                            Serving Metro Manila And Nearby Areas.
                        </h2>
                        <p className="text-gray-600 mb-8 text-[15px]">
                            Most Of Our Projects Are In Manila, Makati, And QC — But We Also Take Jobs In Surrounding Cities And Provinces If The Scope Makes Sense.
                        </p>

                        <div className="space-y-2">
                            {areas.map((area) => (
                                <div key={area.name} className={`flex items-center gap-3 py-2.5 px-4 rounded-lg ${area.primary ? 'bg-white shadow-sm' : 'hover:bg-white/50 transition-colors'}`}>
                                    <div className={`w-2 h-2 rounded-full ${area.primary ? 'bg-brand-green' : 'bg-gray-300'}`} />
                                    <span className={`font-medium ${area.primary ? 'text-charcoal' : 'text-gray-600'}`}>{area.name}</span>
                                    {area.primary && <span className="text-brand-green text-xs font-bold ml-auto">Base area</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
