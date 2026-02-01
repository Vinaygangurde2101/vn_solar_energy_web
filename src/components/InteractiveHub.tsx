import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Minus,
    CloudRain,
    Home,
    Clock,
    HelpCircle,
    Lightbulb,
    ArrowUpRight,
    Sun,
    Zap
} from 'lucide-react';

const faqs = [
    {
        question: "How much roof space is required for a 1kW solar system?",
        answer: "Typically, a 1kW solar system requires approximately 80 to 100 square feet of shadow-free rooftop area. For a standard 3kW home system, you would need about 250-300 sq. ft."
    },
    {
        question: "Do solar panels work during rainy or cloudy days?",
        answer: "Yes! While their efficiency is lower than on a bright sunny day, solar panels still produce electricity using diffused light. Modern Tier-1 panels are designed to perform well even in low-light conditions prevalent during the Indian monsoon."
    },
    {
        question: "What is Net Metering and how does it benefit me?",
        answer: "Net Metering is a billing mechanism that credits solar energy system owners for the electricity they add to the grid. If you produce more energy than you use, the excess is sent back to the grid, and your bill is reduced accordingly."
    },
    {
        question: "How often do solar panels need maintenance?",
        answer: "Solar systems are very low maintenance. We recommend cleaning the panels with plain water every 2 weeks to remove dust (which is common in India). Aside from that, a professional check-up once a year is sufficient."
    }
];

const facts = [
    {
        title: "25+ Year Lifespan",
        desc: "Most solar panels come with a performance warranty of 25 years, but they can keep producing energy for much longer.",
        icon: <Clock className="w-6 h-6" />
    },
    {
        title: "Property Value Up",
        desc: "Houses with solar installations often see a 3-4% increase in property value in the Indian real estate market.",
        icon: <Home className="w-6 h-6" />
    },
    {
        title: "Eco-Hero Status",
        desc: "A typical 5kW home solar system offsets about 6 tons of CO2 per year—that's like planting 100+ trees annually.",
        icon: <Zap className="w-6 h-6" />
    }
];

const InteractiveHub = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-[#f8fafc] relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#1a4a8e]/5 -skew-x-12 translate-x-1/3"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

                    {/* FAQ Accordion Side */}
                    <div>
                        <div className="inline-flex items-center gap-2 bg-blue-100 text-[#1a4a8e] px-4 py-2 rounded-full mb-6 font-bold text-sm">
                            <HelpCircle size={18} />
                            KNOWLEDGE HUB
                        </div>
                        <h2 className="text-4xl font-bold text-[#1a4a8e] mb-10 leading-tight">
                            Solar Simplified: <br /><span className="text-[#f39200]">Everything you need to know</span>
                        </h2>

                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div
                                    key={index}
                                    className={`rounded-2xl border transition-all duration-300 ${activeIndex === index
                                            ? 'bg-white border-[#1a4a8e] shadow-xl translate-x-2'
                                            : 'bg-white/50 border-slate-200 hover:border-slate-300'
                                        }`}
                                >
                                    <button
                                        onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                        className="w-full px-6 py-5 text-left flex justify-between items-center"
                                    >
                                        <span className={`font-bold text-lg ${activeIndex === index ? 'text-[#1a4a8e]' : 'text-slate-700'}`}>
                                            {faq.question}
                                        </span>
                                        <div className={`p-1 rounded-full transition-transform duration-300 ${activeIndex === index ? 'bg-[#1a4a8e] text-white rotate-180' : 'bg-slate-100 text-slate-500'}`}>
                                            {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                        </div>
                                    </button>
                                    <AnimatePresence>
                                        {activeIndex === index && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                                                    {faq.answer}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Interesting Facts Grid Side */}
                    <div className="flex flex-col justify-center">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {facts.map((fact, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -10 }}
                                    className={`${index === 1 ? 'sm:mt-12' : ''} bg-white p-8 rounded-[2rem] shadow-lg border border-slate-100 group relative overflow-hidden`}
                                >
                                    <div className="absolute top-0 left-0 w-2 h-0 bg-[#f39200] group-hover:h-full transition-all duration-300"></div>
                                    <div className="bg-blue-50 text-[#1a4a8e] w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#1a4a8e] group-hover:text-white transition-colors duration-300">
                                        {fact.icon}
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-800 mb-3">{fact.title}</h4>
                                    <p className="text-slate-500 text-sm leading-relaxed">
                                        {fact.desc}
                                    </p>
                                </motion.div>
                            ))}

                            {/* Special Informative Card */}
                            <div className="bg-gradient-to-br from-[#1a4a8e] to-[#2563a8] p-8 rounded-[2.5rem] text-white shadow-2xl flex flex-col justify-between overflow-hidden relative group">
                                <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-500">
                                    <Sun size={200} />
                                </div>
                                <div className="relative z-10">
                                    <Lightbulb className="text-orange-300 mb-6" size={32} />
                                    <h4 className="text-2xl font-black mb-4 tracking-tight">Expert Tip:</h4>
                                    <p className="text-blue-50/80 text-sm italic">
                                        "Shadow mapping is the most critical part of installation. Even a small shadow from a chimney can drop efficiency by 20%."
                                    </p>
                                </div>
                                <button
                                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="mt-8 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white py-3 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2"
                                >
                                    Learn More Facts
                                    <ArrowUpRight size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="mt-12 flex items-center gap-8 px-4 opacity-50">
                            <div className="flex items-center gap-2">
                                <CloudRain size={20} />
                                <span className="text-xs font-bold uppercase tracking-widest">Weather Tested</span>
                            </div>
                            <div className="w-px h-8 bg-slate-300"></div>
                            <div className="flex items-center gap-2">
                                <Zap size={20} />
                                <span className="text-xs font-bold uppercase tracking-widest">Grid Ready</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default InteractiveHub;
