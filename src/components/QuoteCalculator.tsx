import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    Calculator,
    IndianRupee,
    Sun,
    Battery,
    ArrowRight,
    Info,
    Sparkles,
    TrendingUp,
    ShieldCheck
} from 'lucide-react';

const QuoteCalculator = () => {
    const [monthlyBill, setMonthlyBill] = useState<number>(3000);

    const results = useMemo(() => {
        const avgUnitRate = 8;
        const unitsPerMonth = monthlyBill / avgUnitRate;
        const dailyRequirement = unitsPerMonth / 30;
        const systemSizeKw = Math.ceil((dailyRequirement / 4) * 2) / 2;
        const baseCost = systemSizeKw * 60000;

        let subsidy = 0;
        if (systemSizeKw <= 2) {
            subsidy = systemSizeKw * 30000;
        } else if (systemSizeKw <= 3) {
            subsidy = 60000 + (systemSizeKw - 2) * 18000;
        } else {
            subsidy = 78000;
        }

        const netCost = baseCost - subsidy;
        const annualSavings = monthlyBill * 12;

        return {
            systemSizeKw,
            baseCost,
            subsidy,
            netCost,
            annualSavings,
            co2Saved: (systemSizeKw * 1.5).toFixed(1)
        };
    }, [monthlyBill]);

    return (
        <section id="quote-calculator" className="py-12 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="text-center mb-8 px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 bg-blue-100/80 text-[#1a4a8e] px-3 py-1 rounded-full mb-3 font-bold text-[10px] tracking-wider border border-blue-200"
                    >
                        <Sparkles size={12} className="text-[#f39200]" />
                        SOLAR SAVINGS ESTIMATOR
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl md:text-3xl font-extrabold text-[#1a4a8e] mb-3 tracking-tight"
                    >
                        Smart Solar Quote <span className="text-[#f39200]">Calculator</span>
                    </motion.h2>
                    <p className="text-slate-500 max-w-lg mx-auto text-sm leading-relaxed mb-4">
                        Instantly visualize your savings and system requirements.
                    </p>
                    <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 px-5 py-2 rounded-full font-black text-sm border-2 border-emerald-200 shadow-lg shadow-emerald-500/10 mb-6 scale-110">
                        <ShieldCheck size={18} className="animate-pulse" />
                        UP TO ₹78,000 SUBSIDY AVAILABLE
                    </div>



                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative z-10">

                    {/* Input Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-xl shadow-blue-900/5 border border-slate-100"
                    >
                        <div className="mb-6">
                            <div className="flex justify-between items-center mb-4">
                                <div>
                                    <h3 className="text-slate-800 font-bold flex items-center gap-2 text-sm">
                                        <Calculator size={16} className="text-[#1a4a8e]" />
                                        Usage
                                    </h3>
                                </div>
                                <div className="bg-[#1a4a8e] text-white px-4 py-1.5 rounded-lg shadow-md italic font-black text-lg">
                                    ₹{monthlyBill.toLocaleString()}
                                </div>
                            </div>

                            <div className="relative pt-2">
                                <input
                                    type="range"
                                    min="500"
                                    max="15000"
                                    step="500"
                                    value={monthlyBill}
                                    onChange={(e) => setMonthlyBill(parseInt(e.target.value))}
                                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#f39200]"
                                />
                                <div className="flex justify-between text-[8px] text-slate-400 mt-2 font-bold uppercase">
                                    <span>₹500</span>
                                    <span>₹15,000+</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
                            <div className="p-3 rounded-xl bg-blue-50/50 border border-blue-100 flex items-center gap-3">
                                <div className="bg-white p-2 rounded-lg shadow-sm text-[#1a4a8e]">
                                    <Sun size={18} />
                                </div>
                                <div>
                                    <p className="text-[8px] font-bold text-[#1a4a8e]/60 uppercase mb-0.5">Size</p>
                                    <p className="text-sm font-black text-[#1a4a8e]">{results.systemSizeKw} kW</p>
                                </div>
                            </div>

                            <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 flex items-center gap-3">
                                <div className="bg-white p-2 rounded-lg shadow-sm text-emerald-600">
                                    <TrendingUp size={18} />
                                </div>
                                <div>
                                    <p className="text-[8px] font-bold text-emerald-600/60 uppercase mb-0.5">Savings</p>
                                    <p className="text-sm font-black text-emerald-700">₹{results.annualSavings.toLocaleString()}/Y</p>
                                </div>
                            </div>
                        </div>

                        <p className="mt-5 text-[9px] text-slate-400 font-medium italic flex items-center gap-1.5 bg-slate-50 p-2.5 rounded-lg">
                            <Info size={10} className="shrink-0" />
                            Note: Final quote may vary based on site survey.
                        </p>
                    </motion.div>

                    {/* Result Card Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-7"
                    >
                        <div className="bg-[#1a4a8e] rounded-3xl p-6 md:p-8 text-white shadow-xl shadow-blue-900/30 overflow-hidden relative">
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                                    <h4 className="text-base font-black tracking-tight flex items-center gap-2">
                                        <IndianRupee size={18} className="text-[#f39200]" />
                                        Investment Summary
                                    </h4>
                                    <div className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg">
                                        <Battery size={14} className="text-emerald-400" />
                                        <span className="text-[9px] font-bold">{results.co2Saved} Tons/yr</span>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between items-center px-1 text-sm">
                                        <span className="text-white/60">System Cost</span>
                                        <span className="font-bold">₹{results.baseCost.toLocaleString()}</span>
                                    </div>

                                    <div className="flex justify-between items-center bg-emerald-400/10 px-4 py-4 rounded-2xl border-2 border-emerald-400/30 text-sm shadow-xl group relative">
                                        <span className="text-white flex items-center gap-2 font-black uppercase tracking-tight">
                                            Govt. Subsidy
                                            <Info size={14} className="opacity-60" />
                                        </span>
                                        <div className="flex flex-col items-end">
                                            <span className="font-black text-emerald-300 text-2xl italic tracking-tighter">
                                                - ₹{results.subsidy.toLocaleString()}
                                            </span>
                                            <span className="text-[9px] text-white/70 font-black uppercase tracking-widest bg-emerald-900/40 px-2 py-0.5 rounded-md mt-1">
                                                PM Surya Ghar
                                            </span>
                                        </div>
                                    </div>



                                    <div className="pt-4">
                                        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                                            <div>
                                                <span className="text-[#f39200] text-[9px] font-black uppercase tracking-widest block mb-0.5">Net Investment</span>
                                                <span className="text-3xl font-black text-white italic tracking-tighter">
                                                    ₹{results.netCost.toLocaleString()}
                                                </span>
                                            </div>
                                            <button
                                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                                className="w-full sm:w-auto bg-[#f39200] text-white px-5 py-3 rounded-lg font-black text-sm hover:bg-white hover:text-[#1a4a8e] transition-all flex items-center justify-center gap-2 shadow-lg"
                                            >
                                                BOOK SURVEY
                                                <ArrowRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4 text-[8px] font-bold uppercase tracking-widest text-white/40">
                                    <span className="flex items-center gap-1">
                                        <div className="w-1 h-1 rounded-full bg-emerald-400"></div> Expert Verified
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <div className="w-1 h-1 rounded-full bg-[#f39200]"></div> Precision Estimate
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default QuoteCalculator;
