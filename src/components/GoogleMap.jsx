export default function GoogleMap() {
    return (
        <section className="bg-white border-t border-gray-100">
            <div className="max-w-site mx-auto px-4 md:px-8 py-12 md:py-16">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-2">
                    <div>
                        <h3 className="text-charcoal font-black text-2xl tracking-tight">Visit Our Office</h3>
                        <p className="text-gray-500 text-sm mt-2">1900 Sagrada Familia, San Andres Bukid, Santa Ana, Manila 1009</p>
                    </div>
                    <a href="https://www.google.com/maps/search/1900+Sagrada+Familia+Santa+Ana+Manila" target="_blank" rel="noopener noreferrer"
                        className="text-brand-green text-sm font-bold hover:underline whitespace-nowrap">
                        Open In Google Maps →
                    </a>
                </div>
            </div>
            <div className="w-full h-[350px] md:h-[400px]">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.5!2d121.008!3d14.576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c9d3b0b0b0b1%3A0x3b0b0b0b0b0b0b0b!2sSagrada+Familia%2C+Santa+Ana%2C+Manila!5e0!3m2!1sen!2sph!4v1709000000000"
                    className="w-full h-full border-0" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                    title="JITDC office location in Santa Ana, Manila" />
            </div>
        </section>
    );
}
