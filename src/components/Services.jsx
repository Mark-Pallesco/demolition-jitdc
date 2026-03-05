import { useScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
    {
        title: 'House Demolition',
        description: 'Full teardown of residential homes — concrete, wood, or mixed. We handle 1 to 3-story houses, including those on narrow streets where we can only do manual work.',
        tag: 'Most requested',
        large: true,
    },
    {
        title: 'Commercial Demolition',
        description: 'Office spaces, old warehouses, retail buildings. We bring in the right equipment and coordinate with building admin for access and scheduling.',
        tag: null,
        large: false,
    },
    {
        title: 'Interior Stripping',
        description: 'Gutting interiors for renovation — wall removal, ceiling teardown, tile breaking, fixture removal. We keep the structure intact and haul out all debris.',
        tag: null,
        large: false,
    },
    {
        title: 'Manual Demolition',
        description: 'For tight spots where heavy equipment can\'t reach. Common in Manila\'s narrow residential streets. Our crew works by hand with proper tools and safety gear.',
        tag: 'Manila specialty',
        large: false,
    },
    {
        title: 'Debris Hauling & Site Clearing',
        description: 'We don\'t just knock things down. Full cleanup — debris removal, site leveling, ready for your next construction phase. Dump truck and hauling included.',
        tag: null,
        large: false,
    },
    {
        title: 'Permit Processing',
        description: 'We handle barangay clearance, demolition permits, and coordinate with the city engineering office. You sign the forms, we do the legwork.',
        tag: 'Saves you weeks',
        large: false,
    },
];

export default function Services() {
    const [ref, isVisible] = useScrollAnimation(0.05);

    return (
        <section id="services" className="py-24 md:py-32 bg-light-gray" ref={ref}>
            <div className="max-w-site mx-auto px-4 md:px-8">
                <div className="max-w-4xl mb-20 text-center mx-auto">
                    <p className="text-brand-green font-black text-sm uppercase tracking-[0.2em] mb-6">
                        What We Do
                    </p>
                    <h2 className="text-charcoal mb-8">
                        Specialized&nbsp;Demolition.
                    </h2>
                    <p className="text-gray-600 text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto">
                        From Residential Teardowns To Industrial Disassembly — We Have The Crew And Equipment To Clear Any Site In Metro Manila.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {services.map((service, i) => (
                        <div
                            key={service.title}
                            className={`relative bg-white rounded-2xl p-6 md:p-10 border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:border-brand-green/20 group ${service.large ? 'sm:col-span-2 lg:col-span-1' : ''
                                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            {service.tag && (
                                <span className="absolute top-4 right-4 md:top-8 md:right-8 bg-brand-green border border-brand-green/20 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1.5 md:px-4 md:py-2 rounded-full">
                                    {service.tag}
                                </span>
                            )}
                            <h5 className="text-xl md:text-2xl font-black text-charcoal mb-4 md:mb-6 pr-16 md:pr-0 group-hover:text-brand-green transition-colors leading-tight">
                                {service.title}
                            </h5>
                            <p className="text-gray-600 text-base md:text-lg leading-relaxed">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
