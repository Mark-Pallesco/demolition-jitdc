import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
    {
        name: 'David Yoingco',
        location: 'Santa Ana, Manila',
        rating: 5,
        text: 'Found them online and they did a great job. The road to our property was narrow so they had to do the demolition manually, but the work was fast. They handled the barangay clearance and demolition permit too — kept us updated through Viber throughout.',
        project: 'House demolition',
    },
    {
        name: 'Jessamine Tamayo',
        location: 'Quezon City',
        rating: 5,
        text: 'Responsive from the first message. They came to do the site visit the next day and gave us a clear quote. No hidden charges. Finished the interior stripping in two days and hauled everything out.',
        project: 'Interior demolition',
    },
    {
        name: 'Thap Jacque',
        location: 'Makati',
        rating: 5,
        text: 'The contractor was cooperative and acted fast. We had a tight deadline because the renovation crew was coming in the following week. They finished ahead of schedule and the site was completely clean.',
        project: 'Commercial space demolition',
    },
];

function Stars({ count }) {
    return (
        <div className="flex gap-0.5 text-brand-green">
            {Array.from({ length: count }).map((_, i) => (
                <span key={i} className="text-base">★</span>
            ))}
        </div>
    );
}

export default function Testimonials() {
    const [ref, isVisible] = useScrollAnimation(0.1);

    return (
        <section id="testimonials" className="py-24 md:py-32 bg-light-gray" ref={ref}>
            <div className="max-w-site mx-auto px-4 md:px-8">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <p className="text-brand-green font-black text-sm uppercase tracking-[0.2em] mb-6">
                        Client Reviews
                    </p>
                    <h2 className="text-charcoal leading-[1.1]">
                        What People Say After Working With&nbsp;Us.
                    </h2>
                </div>

                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-3 text-sm text-gray-600 font-medium">
                        <Stars count={5} />
                        <span>5.0 Average From 49 Reviews On Google</span>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <div
                            key={t.name}
                            className={`bg-white rounded-xl p-7 transition-all duration-500 ${i === 1 ? 'md:-mt-4 shadow-xl border-t-4 border-brand-green' : 'shadow-md border border-gray-100'
                                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            <Stars count={t.rating} />

                            <p className="text-gray-700 leading-relaxed mt-4 mb-6 text-[15px]">
                                "{t.text}"
                            </p>

                            <div className="border-t border-gray-100 pt-4">
                                <div className="font-bold text-charcoal">{t.name}</div>
                                <div className="text-gray-500 text-sm">{t.project} • {t.location}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
