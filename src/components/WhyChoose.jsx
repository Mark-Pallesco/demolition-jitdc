import { useScrollAnimation } from '../hooks/useScrollAnimation';

const reasons = [
    {
        title: 'We handle the permits',
        detail: 'Barangay clearance, demolition permit, city engineering — we do the paperwork so you don\'t have to.',
    },
    {
        title: 'Fair pricing, no surprises',
        detail: 'We give you one price and stick to it. If anything changes on site, we talk to you before adding costs.',
    },
    {
        title: 'Viber updates daily',
        detail: 'Our foreman sends you progress photos and updates through Viber every day until the job is done.',
    },
    {
        title: 'We clean up after ourselves',
        detail: 'Demolition includes full debris hauling and site clearing. We leave your lot ready for the next step.',
    },
    {
        title: '5.0 rating, 49 reviews',
        detail: 'Our clients keep coming back and referring us. Check our Google reviews — they speak for themselves.',
    },
    {
        title: 'We know Manila\'s tight spots',
        detail: 'Narrow roads in Manila? No problem. We have an experienced crew for manual demolition in hard-to-reach areas.',
    },
];

export default function WhyChoose() {
    const [ref, isVisible] = useScrollAnimation(0.05);

    return (
        <section className="py-20 md:py-28 bg-white relative overflow-hidden" ref={ref}>
            {/* Subtle industrial texture */}
            <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='none'/%3E%3Cpath d='M0 40L40 0' stroke='%23000' stroke-width='0.5'/%3E%3C/svg%3E")`,
            }} />

            <div className="relative max-w-site mx-auto px-4 md:px-8">
                <div className="max-w-xl mb-14">
                    <p className="text-brand-green font-bold text-sm uppercase tracking-widest mb-3">
                        Why Clients Choose Us
                    </p>
                    <h2 className="text-charcoal leading-tight">
                        We Don't Just Demolish — We Make The Whole Process Easy For You.
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reasons.map((reason, i) => (
                        <div
                            key={reason.title}
                            className={`p-8 rounded-2xl bg-light-gray border border-gray-100 hover:border-brand-green/20 transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                                }`}
                            style={{
                                transitionDelay: `${i * 80}ms`,
                                transitionDuration: '500ms',
                            }}
                        >
                            <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center text-brand-green mb-6">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-charcoal font-black text-xl mb-3">{reason.title}</h3>
                            <p className="text-gray-600 text-[15px] leading-relaxed">{reason.detail}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
