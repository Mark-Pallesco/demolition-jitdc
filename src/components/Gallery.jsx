import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import galleryBeforeAfter from '../assets/images/gallery-before-after.png';
import galleryExterior from '../assets/images/gallery-exterior.png';
import galleryInterior from '../assets/images/gallery-interior.png';
import galleryClearing from '../assets/images/gallery-clearing.png';

const images = [
    { src: galleryExterior, title: '2-Story House Teardown, Santa Ana', category: 'Exterior', tall: true },
    { src: galleryBeforeAfter, title: 'Before & After — Residential Lot In Makati', category: 'Before & After', tall: false },
    { src: galleryInterior, title: 'Interior Stripping For Condo Renovation', category: 'Interior', tall: false },
    { src: galleryClearing, title: 'Site Cleared And Leveled, Ready For New Build', category: 'Site Clearing', tall: true },
    { src: galleryInterior, title: 'Wall Removal — Retail Space In Quezon City', category: 'Interior', tall: false },
    { src: galleryExterior, title: 'Commercial Building Demo, Pasay', category: 'Exterior', tall: false },
];

export default function Gallery() {
    const [ref, isVisible] = useScrollAnimation(0.05);
    const [lightboxImage, setLightboxImage] = useState(null);

    return (
        <section id="gallery" className="py-24 md:py-32 bg-white" ref={ref}>
            <div className="max-w-site mx-auto px-4 md:px-8">
                <div className="max-w-4xl mr-auto mb-20 uppercase">
                    <p className="text-brand-green font-black text-sm uppercase tracking-[0.2em] mb-6">
                        Our Work
                    </p>
                    <h2 className="text-charcoal leading-[1] mb-8">
                        Visible&nbsp;Results.
                    </h2>
                    <p className="text-gray-600 text-xl leading-relaxed max-w-2xl">
                        Real Project Photos From Our Demolition Jobs Across Manila. Every Image Represents A Clean Site Delivered On Time.
                    </p>
                </div>

                <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-8 space-y-4 md:space-y-8">
                    {images.map((img, i) => (
                        <div
                            key={`${img.title}-${i}`}
                            className={`break-inside-avoid relative group cursor-pointer rounded-2xl overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                }`}
                            style={{ transitionDelay: `${i * 100}ms` }}
                            onClick={() => setLightboxImage(img)}
                        >
                            <img
                                src={img.src}
                                alt={img.title}
                                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${img.tall ? 'h-[500px] md:h-[700px]' : 'h-[300px] md:h-[400px]'
                                    }`}
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-white text-xl font-black mb-1">{img.title}</p>
                                <p className="text-brand-yellow text-sm font-bold uppercase tracking-widest">{img.category}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {lightboxImage && (
                <div className="lightbox-overlay" onClick={() => setLightboxImage(null)}>
                    <button
                        className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
                        onClick={() => setLightboxImage(null)}
                    >
                        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <div onClick={(e) => e.stopPropagation()}>
                        <img src={lightboxImage.src} alt={lightboxImage.title} />
                        <p className="text-center mt-3 text-white/80 text-sm">{lightboxImage.title}</p>
                    </div>
                </div>
            )}
        </section>
    );
}
