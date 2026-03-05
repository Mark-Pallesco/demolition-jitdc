import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const propertyTypes = ['House', 'Commercial Building', 'Interior Only'];
const materialTypes = ['Concrete', 'Mixed (concrete + wood)', 'Wood'];
const accessTypes = ['Normal road access', 'Narrow road (manual demo)'];

function estimateCost({ propertyType, size, floors, material, access }) {
    let baseRate = 800;
    if (propertyType === 'Commercial Building') baseRate = 1200;
    if (propertyType === 'Interior Only') baseRate = 600;
    let materialMult = material === 'Concrete' ? 1.3 : material === 'Wood' ? 0.8 : 1.1;
    let accessMult = access.includes('Narrow') ? 1.2 : 1;
    const total = baseRate * (size || 0) * (floors || 1) * materialMult * accessMult;
    return { low: Math.round(total * 0.85), high: Math.round(total * 1.15) };
}

export default function QuoteCalculator() {
    const [ref, isVisible] = useScrollAnimation(0.1);
    const [form, setForm] = useState({
        propertyType: 'House', size: '150', floors: '10', material: 'Concrete', access: 'Normal road access',
    });
    const [estimate, setEstimate] = useState({ low: 0, high: 0 });

    useEffect(() => {
        if (form.size && form.floors) {
            setEstimate(estimateCost({ ...form, size: parseFloat(form.size), floors: parseInt(form.floors) }));
        } else {
            setEstimate({ low: 0, high: 0 });
        }
    }, [form]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleEstimate = (e) => {
        e.preventDefault();
    };

    const clearForm = () => {
        setForm({ propertyType: 'House', size: '150', floors: '10', material: 'Concrete', access: 'Normal road access' });
    };

    const inputClass = "w-full bg-white border border-gray-200 text-charcoal rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all placeholder:text-gray-400 text-sm font-medium";
    const labelClass = "block text-charcoal text-[11px] font-black uppercase tracking-[0.2em] mb-2";

    return (
        <section id="quote-calculator" className="py-20 md:py-32 bg-white overflow-hidden" ref={ref}>
            <div className="max-w-site mx-auto px-4 md:px-8 text-center sm:text-left">
                <div className="bg-white rounded-[1.5rem] md:rounded-[2.5rem] p-3 md:p-6 shadow-2xl max-w-5xl mx-auto border-4 md:border-8 border-gray-50 text-left">
                    <div className="grid lg:grid-cols-12 gap-0 lg:gap-6 bg-white rounded-[1rem] md:rounded-[1.5rem] overflow-hidden">

                        {/* Control Panel (Left) */}
                        <div className="lg:col-span-7 p-8 md:p-12 border-r border-gray-100">
                            <div className="flex items-center gap-3 mb-10">
                                <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center text-white">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-black text-charcoal leading-tight">Cost Estimator</h4>
                                    <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Demolition Widget v2.0</p>
                                </div>
                            </div>

                            <form onSubmit={handleEstimate} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-5">
                                    <div className="col-span-full">
                                        <label className={labelClass}>Structure Type</label>
                                        <select name="propertyType" value={form.propertyType} onChange={handleChange} className={inputClass}>
                                            {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Floor Area (SQM)</label>
                                        <input type="number" name="size" value={form.size} onChange={handleChange} placeholder="e.g. 150" min="1" required className={inputClass} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Number of Floors</label>
                                        <input type="number" name="floors" value={form.floors} onChange={handleChange} placeholder="1" min="1" required className={inputClass} />
                                    </div>
                                    <div>
                                        <label className={labelClass}>Primary Material</label>
                                        <select name="material" value={form.material} onChange={handleChange} className={inputClass}>
                                            {materialTypes.map(t => <option key={t} value={t}>{t}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Road Access</label>
                                        <select name="access" value={form.access} onChange={handleChange} className={inputClass}>
                                            {accessTypes.map(t => <option key={t} value={t}>{t}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="pt-6 flex flex-col md:flex-row gap-4">
                                    <button type="submit" className="flex-1 bg-brand-green text-white font-black py-4 rounded-xl hover:bg-brand-green-dark transition-all shadow-lg active:scale-[0.98] uppercase tracking-widest text-sm">
                                        Calculate Quote
                                    </button>
                                    <button type="button" onClick={clearForm} className="px-8 py-4 bg-gray-100 text-gray-500 font-black rounded-xl hover:bg-gray-200 transition-all uppercase tracking-widest text-sm active:scale-[0.98]">
                                        C
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Display Screen (Right) */}
                        <div className="lg:col-span-5 bg-white p-8 md:p-12 flex flex-col justify-center relative overflow-hidden ring-1 ring-inset ring-gray-100">
                            {/* Clean professional background */}
                            <div className="absolute inset-0 bg-gray-50/50 pointer-events-none" />

                            <div className="relative z-10 flex flex-col h-full justify-between">
                                <div>
                                    <div className="text-brand-green-dark text-[11px] font-black uppercase tracking-[0.3em] mb-6">Live Ballpark Estimate</div>

                                    <div className="animate-fade-in">
                                        {estimate.low === 0 ? (
                                            <div className="text-4xl md:text-6xl font-black text-black tracking-tighter mb-4 leading-none">
                                                ₱ 000,000
                                            </div>
                                        ) : (
                                            <div className="text-4xl md:text-5xl font-black text-black tracking-tighter mb-4 leading-none">
                                                ₱{estimate.low.toLocaleString()}
                                                <span className="block text-xl text-gray-500 font-bold mt-3 uppercase">to</span>
                                                ₱{estimate.high.toLocaleString()}
                                            </div>
                                        )}
                                        <div className="h-2 w-16 bg-brand-green my-8" />
                                        <p className="text-gray-800 text-sm leading-relaxed mb-4 font-bold">
                                            {estimate.low === 0
                                                ? "Enter project specs to generate your estimate."
                                                : "Automated preliminary quote based on market averages in Metro Manila."}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <a href="#contact" className="inline-flex items-center gap-3 bg-brand-green text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-brand-green-dark transition-all group shadow-xl shadow-brand-green/20 w-full justify-center">
                                        Book Final Survey
                                        <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </a>
                                    <div className="mt-8 text-black/20 font-black text-[10px] tracking-[0.4em] select-none uppercase italic border-b-2 border-black/5 pb-1">JITDC CALC PRO</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
