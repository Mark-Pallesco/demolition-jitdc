import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const demolitionTypes = ['House Demolition', 'Commercial Building', 'Interior Stripping', 'Manual Demolition', 'Debris Hauling Only', 'Not Sure Yet'];

export default function ContactForm() {
    const [ref, isVisible] = useScrollAnimation(0.1);
    const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', type: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 6000); };

    return (
        <section id="contact" className="py-24 md:py-32 bg-light-gray" ref={ref}>
            <div className="max-w-site mx-auto px-4 md:px-8">
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <p className="text-brand-green font-black text-sm uppercase tracking-[0.2em] mb-6">
                        Get In Touch
                    </p>
                    <h2 className="text-charcoal leading-[1.05]">
                        Ready To Get&nbsp;Started?
                    </h2>
                    <p className="text-gray-600 text-xl md:text-2xl leading-relaxed mt-6">
                        Send Us The Details And We'll Get Back To You With A Free Estimate — Usually Within A Few Hours.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <div className="space-y-8 md:space-y-12">
                        <div className="space-y-4 md:space-y-6">
                            <h3 className="text-2xl md:text-3xl font-black text-charcoal">Direct Contact</h3>
                            <div className="space-y-4 md:space-y-6">
                                <a href="tel:09354154331" className="flex items-center gap-4 md:gap-6 group">
                                    <div className="w-14 h-14 md:w-16 md:h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all shadow-lg shadow-brand-green/5 flex-shrink-0">
                                        <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="text-xl md:text-2xl font-black text-charcoal tracking-tight leading-none">0935 415 4331</div>
                                        <div className="text-gray-500 font-bold uppercase tracking-widest text-[10px] md:text-xs mt-1">Call Or Viber Anytime</div>
                                    </div>
                                </a>
                                <div className="flex items-start gap-4 md:gap-6">
                                    <div className="w-14 h-14 md:w-16 md:h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green flex-shrink-0 shadow-lg shadow-brand-green/5">
                                        <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="text-lg md:text-xl font-bold text-charcoal leading-tight">Santa Ana Office</div>
                                        <div className="text-gray-600 text-sm md:text-base leading-relaxed mt-1 italic">
                                            1900 Sagrada Familia, San Andres Bukid<br className="hidden sm:block" /> Santa Ana, Manila 1009
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
                        {submitted ? (
                            <div className="bg-brand-green rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
                                <div className="text-5xl md:text-6xl mb-6">🚀</div>
                                <h3 className="text-2xl md:text-3xl font-black mb-3">Message Sent!</h3>
                                <p className="text-white/80 text-lg">We'll Reach Out Real Soon via Viber Or Call.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="bg-light-gray rounded-2xl md:rounded-3xl p-6 md:p-12 border border-gray-100 shadow-xl">
                                <div className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        {[
                                            { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Juan Dela Cruz' },
                                            { label: 'Phone Number', name: 'phone', type: 'tel', placeholder: '0935 XXX XXXX' },
                                        ].map(f => (
                                            <div key={f.name}>
                                                <label className="block text-charcoal/80 text-xs font-black uppercase tracking-widest mb-2">{f.label}</label>
                                                <input type={f.type} name={f.name} value={form[f.name]} onChange={handleChange}
                                                    placeholder={f.placeholder} required
                                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-green transition-all" />
                                            </div>
                                        ))}
                                    </div>
                                    <div>
                                        <label className="block text-charcoal/80 text-xs font-black uppercase tracking-widest mb-2">Project Type</label>
                                        <select name="type" value={form.type} onChange={handleChange}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-green transition-all">
                                            <option value="">Select Category...</option>
                                            {demolitionTypes.map(t => <option key={t} value={t}>{t}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-charcoal/80 text-xs font-black uppercase tracking-widest mb-2">Project Address</label>
                                        <input type="text" name="address" value={form.address} onChange={handleChange} required
                                            placeholder="Where Is The Property Located?"
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-green transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-charcoal/80 text-xs font-black uppercase tracking-widest mb-2">Message</label>
                                        <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                                            placeholder="Describe Your Project Details..."
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-green transition-all resize-none" />
                                    </div>
                                    <button type="submit" className="btn-primary w-full py-5 text-lg shadow-xl shadow-brand-green/20">Send Quote Request</button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
