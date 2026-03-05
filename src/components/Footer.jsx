import logo from '../assets/images/jitdc-logo.png';

export default function Footer() {
    return (
        <footer className=" border-t border-gray-100">
            <div className="max-w-site mx-auto px-4 md:px-8 py-20 md:py-24">
                <div className="grid md:grid-cols-12 gap-16">
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-3 mb-8">
                            <img src={logo} alt="JITDC" className="h-14 w-auto object-contain rounded bg-white p-1 shadow-md" />
                        </div>
                        <p className="text-gray-600 text-[15px] leading-relaxed mb-8 max-w-sm">
                            Professional Demolition Contractor Based In Manila Since 2016.
                            Fully Licensed, Permit-Ready, And Equipped For Structural Clearing.
                        </p>
                        <div className="inline-flex items-center gap-3 bg-white rounded-xl px-5 py-3 border border-gray-200 shadow-sm">
                            <span className="text-brand-green text-sm">★★★★★</span>
                            <span className="text-gray-600 text-sm font-medium">5.0 Official Rating • 49 reviews</span>
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-charcoal font-black text-sm uppercase tracking-widest mb-6">Navigate</h4>
                        <ul className="space-y-4">
                            {['About', 'Services', 'Gallery', 'Reviews', 'Contact'].map(link => (
                                <li key={link}>
                                    <a href={`#${link.toLowerCase()}`} className="text-charcoal/60 hover:text-brand-green transition-colors text-sm font-medium">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-charcoal font-black text-sm uppercase tracking-widest mb-6">Services</h4>
                        <ul className="space-y-4">
                            {['House Demolition', 'Commercial Demo', 'Interior Stripping', 'Manual Demo', 'Debris Hauling', 'Permit Processing'].map(s => (
                                <li key={s}>
                                    <a href="#services" className="text-charcoal/60 hover:text-brand-green transition-colors text-sm font-medium">{s}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-3">
                        <h4 className="text-charcoal font-black text-sm uppercase tracking-widest mb-6">Contact</h4>
                        <div className="space-y-4">
                            <a href="tel:09354154331" className="flex items-center gap-3 text-charcoal/60 hover:text-brand-green transition-colors text-sm font-medium">
                                <span className="p-2 bg-brand-green/10 rounded-lg text-brand-green">📞</span>
                                0935 415 4331
                            </a>
                            <div className="flex items-start gap-3 text-charcoal/60 text-sm font-medium leading-relaxed">
                                <span className="p-2 bg-brand-green/10 rounded-lg text-brand-green">📍</span>
                                1900 Sagrada Familia, San Andres Bukid, Santa Ana, Manila 1009
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-200 py-8">
                <div className="max-w-site mx-auto px-4 md:px-8 text-center md:flex md:items-center md:justify-between">
                    <p className="text-gray-500 text-sm">© 2026 JITDC Demolition Contractor PH. All Rights Reserved.</p>
                    <div className="mt-4 md:mt-0 flex items-center justify-center gap-6">
                        <a href="#" className="text-gray-500 hover:text-brand-green text-xs font-bold uppercase transition-colors">Privacy Policy</a>
                        <a href="#" className="text-gray-500 hover:text-brand-green text-xs font-bold uppercase transition-colors">Terms Of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
