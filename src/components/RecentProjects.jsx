import { useScrollAnimation } from '../hooks/useScrollAnimation';
import galleryExterior from '../assets/images/gallery-exterior.png';
import galleryInterior from '../assets/images/gallery-interior.png';
import galleryClearing from '../assets/images/gallery-clearing.png';

const projects = [
    {
        image: galleryExterior,
        title: 'House Demolition — Santa Ana, Manila',
        details: [
            { label: 'Structure', value: '2-floor residential, concrete' },
            { label: 'Duration', value: '3 days' },
            { label: 'Access', value: 'Narrow road, manual demolition' },
            { label: 'Scope', value: 'Full teardown + debris hauling + site clearing' },
        ],
        note: 'Road was too narrow for equipment so we did the entire job by hand. Barangay clearance and demolition permit secured by our team.',
    },
    {
        image: galleryInterior,
        title: 'Interior Demolition — Commercial Unit, Makati',
        details: [
            { label: 'Structure', value: 'Ground-floor retail space, 120 sqm' },
            { label: 'Duration', value: '2 days' },
            { label: 'Scope', value: 'Wall removal, ceiling teardown, debris hauling' },
        ],
        note: 'Client needed the space gutted for a renovation. We coordinated with building management for after-hours access.',
    },
    {
        image: galleryClearing,
        title: 'Residential Lot Clearing — Taguig',
        details: [
            { label: 'Structure', value: 'Old single-story house, mixed materials' },
            { label: 'Duration', value: '2 days' },
            { label: 'Scope', value: 'Full demolition + site leveling' },
        ],
        note: 'Lot was cleared and leveled for a new home construction. Client found us through a referral.',
    },
];

export default function RecentProjects() {
    const [ref, isVisible] = useScrollAnimation(0.05);

    return (
        <section id="projects" className="py-20 md:py-32 bg-white" ref={ref}>
            <div className="max-w-site mx-auto px-4 md:px-8">
                <div className="max-w-2xl mb-20">
                    <p className="text-brand-green font-bold text-sm uppercase tracking-widest mb-4">Project Showcase</p>
                    <h2 className="text-charcoal leading-tight mb-6">
                        Proven results across Metro Manila.
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        From residential teardowns to complex commercial gutting, we deliver clean sites on schedule. Explore our recent work and technical approaches.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <div
                            key={project.title}
                            className={`group bg-light-gray rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                }`}
                            style={{ transitionDelay: `${i * 150}ms` }}
                        >
                            {/* Image Header */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    loading="lazy"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-brand-green text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded flex items-center gap-1.5 shadow-lg">
                                        <span className="w-1.5 h-1.5 bg-brand-yellow rounded-full animate-pulse" />
                                        Completed
                                    </span>
                                </div>
                            </div>

                            {/* Project Info */}
                            <div className="p-8 flex-grow flex flex-col">
                                <h3 className="text-xl font-extrabold text-charcoal mb-4 group-hover:text-brand-green transition-colors leading-tight">
                                    {project.title}
                                </h3>

                                <div className="space-y-4 mb-8">
                                    {project.details.slice(0, 3).map((d) => (
                                        <div key={d.label} className="flex items-start gap-3">
                                            <div className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-yellow flex-shrink-0" />
                                            <div>
                                                <div className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">{d.label}</div>
                                                <div className="text-sm text-charcoal font-semibold mt-0.5">{d.value}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-auto pt-6 border-t border-gray-200">
                                    <p className="text-gray-500 text-sm leading-relaxed italic">
                                        "{project.note.length > 120 ? project.note.substring(0, 120) + '...' : project.note}"
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <p className="text-gray-500 text-sm mb-6 font-medium">Have a similar project in mind?</p>
                    <a href="#contact" className="btn-outline text-sm py-3 px-10">
                        Discuss Your Project Scope →
                    </a>
                </div>
            </div>
        </section>
    );
}
