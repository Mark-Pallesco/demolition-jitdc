import { useScrollAnimation } from '../hooks/useScrollAnimation';

const badges = [
    'Licensed Contractor',
    'Permit Processing',
    'Barangay Clearance',
    'Insured Crew',
    '5.0 Google Rating',
];

export default function TrustBar() {
    const [ref, isVisible] = useScrollAnimation(0.2);

    return (
        <section ref={ref} className="bg-light-gray border-y border-gray-100">
            <div className="max-w-site mx-auto px-4 md:px-8 py-5">
                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                    {badges.map((badge, i) => (
                        <div
                            key={badge}
                            className={`flex items-center gap-2 transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'
                                }`}
                            style={{ transitionDelay: `${i * 80}ms` }}
                        >
                            <div className="w-1.5 h-1.5 bg-brand-green rounded-full" />
                            <span className="text-charcoal/70 text-sm font-bold uppercase tracking-wide">{badge}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
