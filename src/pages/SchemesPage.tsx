import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Sun,
    IndianRupee,
    Info,
    CheckCircle2,
    Calculator,
    Waves
} from 'lucide-react';

const translations = {
    en: {
        title: "Government Solar Schemes & Benefits",
        subtitle: "Empowering Indian homes with clean energy. Explore the latest subsidies and financial benefits available for your solar journey.",
        viewDetails: "View Details",
        whySolar: "Why Choose Government Schemes?",
        schemes: [
            {
                id: 1,
                title: "PM Surya Ghar: Muft Bijli Yojana",
                benefit: "Up to ₹78,000 Subsidy",
                summary: "Launched in 2024 to provide free electricity to 1 crore households by promoting rooftop solar.",
                details: [
                    "Up to 300 units of free electricity monthly",
                    "60% subsidy for systems up to 2kW",
                    "40% additional subsidy for 2-3kW capacity",
                    "Direct Benefit Transfer to your bank account"
                ],
                icon: <Sun className="w-8 h-8 text-yellow-500" />
            },
            {
                id: 2,
                title: "PM-KUSUM Scheme",
                benefit: "Support for Farmers",
                summary: "Focused on providing energy security to farmers through solar-powered irrigation systems.",
                details: [
                    "Solarization of existing energy-intensive pumps",
                    "Set up small solar plants on barren land",
                    "Reduces dependence on diesel and grid electricity",
                    "Increases agricultural income significantly"
                ],
                icon: <Waves className="w-8 h-8 text-blue-500" />
            },
            {
                id: 3,
                title: "National Portal for Rooftop Solar",
                benefit: "Simplified Information",
                summary: "A unified platform to understand solar installations and subsidies across India.",
                details: [
                    "Information on registered vendors nationwide",
                    "Step-by-step guidance on the process",
                    "Details on verification and inspection by DISCOM",
                    "Timeline for subsidy release post-approval"
                ],
                icon: <CheckCircle2 className="w-8 h-8 text-green-500" />
            }
        ],
        calculatorTitle: "Estimated Subsidy Calculator",
        calculatorDesc: "Get a quick estimate of the subsidy you can receive based on your system capacity.",
        kwLabel: "System Capacity (kW)",
        subsidyResult: "Estimated Subsidy:",
        disclaimer: "*Subsidy rates are subject to change as per government updates."
    },
    hi: {
        title: "सरकारी सौर ऊर्जा योजनाएं और लाभ",
        subtitle: "भारतीय घरों को स्वच्छ ऊर्जा से सशक्त बनाना। अपनी सौर यात्रा के लिए उपलब्ध नवीनतम सब्सिडी और वित्तीय लाभों का पता लगाएं।",
        viewDetails: "विवरण देखें",
        whySolar: "सरकारी योजनाओं को क्यों चुनें?",
        schemes: [
            {
                id: 1,
                title: "पीएम सूर्य घर: मुफ्त बिजली योजना",
                benefit: "₹78,000 तक की सब्सिडी",
                summary: "छत पर सौर ऊर्जा को बढ़ावा देकर 1 करोड़ घरों को मुफ्त बिजली प्रदान करने के लिए 2024 में शुरू की गई।",
                details: [
                    "प्रति माह 300 यूनिट तक मुफ्त बिजली",
                    "2kW तक के सिस्टम के लिए 60% सब्सिडी",
                    "2-3kW क्षमता के लिए 40% अतिरिक्त सब्सिडी",
                    "सीधे आपके बैंक खाते में सब्सिडी ट्रांसफर"
                ],
                icon: <Sun className="w-8 h-8 text-yellow-500" />
            },
            {
                id: 2,
                title: "पीएम-कुसुम योजना",
                benefit: "किसानों के लिए सहायता",
                summary: "सौर ऊर्जा संचालित सिंचाई प्रणालियों के माध्यम से किसानों को ऊर्जा सुरक्षा प्रदान करने पर केंद्रित।",
                details: [
                    "मौजूदा ऊर्जा-गहन पंपों का सौरकरण",
                    "बंजर भूमि पर छोटे सौर संयंत्र स्थापित करें",
                    "डीजल और ग्रिड बिजली पर निर्भरता कम करता है",
                    "कृषि आय में उल्लेखनीय वृद्धि करता है"
                ],
                icon: <Waves className="w-8 h-8 text-blue-500" />
            },
            {
                id: 3,
                title: "राष्ट्रीय सौर छत पोर्टल",
                benefit: "सरलीकृत जानकारी",
                summary: "पूरे भारत में सौर इंस्टॉलेशन और सब्सिडी को समझने के लिए एक एकीकृत मंच।",
                details: [
                    "देश भर में पंजीकृत विक्रेताओं की जानकारी",
                    "प्रक्रिया पर चरण-दर-चरण मार्गदर्शन",
                    "डिस्कॉम (DISCOM) द्वारा सत्यापन और निरीक्षण का विवरण",
                    "अनुमोदन के बाद सब्सिडी जारी करने की समयसीमा"
                ],
                icon: <CheckCircle2 className="w-8 h-8 text-green-500" />
            }
        ],
        calculatorTitle: "अनुमानित सब्सिडी कैलकुलेटर",
        calculatorDesc: "अपनी सिस्टम क्षमता के आधार पर प्राप्त होने वाली सब्सिडी का त्वरित अनुमान प्राप्त करें।",
        kwLabel: "सिस्टम क्षमता (kW)",
        subsidyResult: "अनुमानित सब्सिडी:",
        disclaimer: "*सब्सिडी की दरें सरकारी अपडेट के अनुसार परिवर्तन के अधीन हैं।"
    },
    mr: {
        title: "सरकारी सौर ऊर्जा योजना आणि लाभ",
        subtitle: "भारतीय घरांना स्वच्छ ऊर्जेने सक्षम करणे. तुमच्या सौर प्रवासासाठी उपलब्ध नवीनतम सबसिडी आणि आर्थिक फायद्यांची माहिती घ्या.",
        viewDetails: "तपशील पहा",
        whySolar: "सरकारी योजना का निवडाव्यात?",
        schemes: [
            {
                id: 1,
                title: "पीएम सूर्य घर: मोफत वीज योजना",
                benefit: "₹७८,००० पर्यंत अनुदान",
                summary: "छतावरील सौर उर्जेला प्रोत्साहन देऊन १ कोटी कुटुंबांना मोफत वीज देण्यासाठी २०२४ मध्ये सुरू करण्यात आली.",
                details: [
                    "दरमहा ३०० युनिट पर्यंत मोफत वीज",
                    "२ किलोवॅट पर्यंतच्या सिस्टमसाठी ६०% अनुदान",
                    "२-३ किलोवॅट क्षमतेसाठी ४०% अतिरिक्त अनुदान",
                    "सबसिडी थेट तुमच्या बँक खात्यात जमा केली जाते"
                ],
                icon: <Sun className="w-8 h-8 text-yellow-500" />
            },
            {
                id: 2,
                title: "पीएम-कुसुम योजना",
                benefit: "शेतकऱ्यांसाठी साहाय्य",
                summary: "सौर ऊर्जेवर चालणाऱ्या सिंचन प्रणालीद्वारे शेतकऱ्यांना ऊर्जा सुरक्षा प्रदान करण्यावर लक्ष केंद्रित.",
                details: [
                    "विद्यमान ऊर्जा-केंद्रित पंपांचे सौरकरण",
                    "पडीक जमिनीवर लहान सौर प्रकल्प उभारणे",
                    "डिझेल आणि ग्रिड विजेवरील अवलंबित्व कमी करते",
                    "शेतीतून मिळणाऱ्या उत्पन्नात लक्षणीय वाढ होते"
                ],
                icon: <Waves className="w-8 h-8 text-blue-500" />
            },
            {
                id: 3,
                title: "नॅशनल पोर्टल फॉर रूफटॉप सोलर",
                benefit: "सुलभ माहिती",
                summary: "संपूर्ण भारतातील सौर इंस्टॉलेशन आणि सबसिडी समजून घेण्यासाठी एक एकीकृत व्यासपीठ.",
                details: [
                    "देशभरातील नोंदणीकृत विक्रेत्यांची माहिती",
                    "प्रक्रियेवर टप्प्याटप्प्याने मार्गदर्शन",
                    "डिस्कॉम (DISCOM) द्वारे पडताळणी आणि निरीक्षणाचे तपशील",
                    "मंजुरीनंतर सबसिडी मिळण्याची कालमर्यादा"
                ],
                icon: <CheckCircle2 className="w-8 h-8 text-green-500" />
            }
        ],
        calculatorTitle: "अनुमानित सबसिडी कॅल्क्युलेटर",
        calculatorDesc: "तुमच्या सिस्टमच्या क्षमतेनुसार तुम्हाला मिळणाऱ्या सबसिडीचा त्वरित अंदाज मिळवा.",
        kwLabel: "सिस्टम क्षमता (किलोवॅट)",
        subsidyResult: "अंदाजित अनुदान:",
        disclaimer: "*सबसिडीचे दर सरकारी अपडेटनुसार बदलू शकतात."
    }
};

const SchemesPage = () => {
    const [lang, setLang] = useState<'en' | 'hi' | 'mr'>('en');
    const [capacity, setCapacity] = useState<number>(3);
    const t = translations[lang];

    const calculateSubsidy = (kw: number) => {
        if (kw <= 2) return kw * 30000;
        if (kw <= 3) return 60000 + (kw - 2) * 18000;
        return 78000;
    };

    return (
        <div className="pt-20 bg-slate-50 min-h-screen font-sans">
            {/* Hero Section */}
            <section className="relative h-[450px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/solar_government_india_1769835487399.png"
                        alt="Solar Panels"
                        className="w-full h-full object-cover brightness-50"
                    />
                </div>
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex justify-center gap-3 mb-8"
                    >
                        {[
                            { code: 'en', label: 'English' },
                            { code: 'hi', label: 'हिंदी' },
                            { code: 'mr', label: 'मराठी' }
                        ].map((l) => (
                            <button
                                key={l.code}
                                onClick={() => setLang(l.code as any)}
                                className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${lang === l.code
                                    ? 'bg-[#f39200] text-white shadow-lg'
                                    : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-md'
                                    }`}
                            >
                                {l.label}
                            </button>
                        ))}
                    </motion.div>

                    <motion.h1
                        key={`${lang}-title`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold text-white mb-6"
                    >
                        {t.title}
                    </motion.h1>
                    <motion.p
                        key={`${lang}-subtitle`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-white/90 mb-8 leading-relaxed"
                    >
                        {t.subtitle}
                    </motion.p>
                </div>
            </section>

            {/* Schemes Grid */}
            <section className="max-w-7xl mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {t.schemes.map((scheme, index) => (
                        <motion.div
                            key={`${lang}-${scheme.id}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all border border-slate-100 flex flex-col"
                        >
                            <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                                {scheme.icon}
                            </div>
                            <h3 className="text-2xl font-black text-[#1a4a8e] mb-3 tracking-tight">{scheme.title}</h3>
                            <div className="bg-emerald-50 self-start px-4 py-2 rounded-xl border border-emerald-100 mb-6 shadow-sm">
                                <p className="text-emerald-600 font-black text-xl italic tracking-tighter flex items-center gap-2">
                                    <IndianRupee size={20} />
                                    {scheme.benefit}
                                </p>
                            </div>

                            <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                                {scheme.summary}
                            </p>
                            <div className="space-y-3 pt-4 border-t border-slate-50">
                                {scheme.details.map((detail, i) => (
                                    <li key={i} className="flex items-start gap-2 text-slate-700 text-sm list-none">
                                        <CheckCircle2 size={16} className="text-green-500 mt-0.5 shrink-0" />
                                        <span>{detail}</span>
                                    </li>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Interactive Calculator Section */}
            <section className="bg-[#1a4a8e] py-20 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#f39200]/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

                <div className="max-w-4xl mx-auto px-4 relative z-10">
                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
                        <div className="flex flex-col md:flex-row items-center gap-12">
                            <div className="flex-1 text-center md:text-left">
                                <div className="inline-flex items-center gap-2 bg-blue-50 text-[#1a4a8e] px-4 py-2 rounded-full mb-6 font-semibold">
                                    <Calculator size={18} />
                                    {t.calculatorTitle}
                                </div>
                                <h2 className="text-3xl font-bold text-slate-800 mb-4">{t.calculatorTitle}</h2>
                                <p className="text-slate-600 mb-8">{t.calculatorDesc}</p>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-4 flex justify-between">
                                            {t.kwLabel}
                                            <span className="text-[#1a4a8e] font-bold">{capacity} kW</span>
                                        </label>
                                        <input
                                            type="range"
                                            min="1"
                                            max="10"
                                            step="0.5"
                                            value={capacity}
                                            onChange={(e) => setCapacity(parseFloat(e.target.value))}
                                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1a4a8e]"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="w-full md:w-auto">
                                <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center min-w-[280px]">
                                    <p className="text-slate-500 font-medium mb-2 uppercase tracking-wider text-xs">{t.subsidyResult}</p>
                                    <div className="relative inline-block">
                                        <motion.div
                                            key={capacity}
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            className="text-5xl md:text-6xl font-black text-[#1a4a8e] mb-4 bg-gradient-to-br from-emerald-50 to-white px-8 py-4 rounded-[2rem] border-4 border-emerald-200 shadow-xl italic tracking-tighter"
                                        >
                                            ₹{calculateSubsidy(capacity).toLocaleString()}
                                        </motion.div>
                                        {calculateSubsidy(capacity) === 78000 && (
                                            <motion.div
                                                initial={{ y: 20, opacity: 0, scale: 0.5 }}
                                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                                className="absolute -top-4 -right-6 bg-emerald-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-2xl rotate-12 uppercase tracking-widest border-2 border-white ring-4 ring-emerald-100"
                                            >
                                                MAX BENEFIT!
                                            </motion.div>
                                        )}
                                    </div>

                                    <p className="text-xs text-slate-400 italic mt-2">
                                        {t.disclaimer}
                                    </p>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Focus Section */}
            <section className="max-w-7xl mx-auto px-4 py-20">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 order-2 md:order-1">
                        <h2 className="text-3xl font-bold text-[#1a4a8e] mb-10">{t.whySolar}</h2>
                        <div className="grid grid-cols-1 gap-6">
                            {[
                                {
                                    title: lang === 'mr' ? "थेट लाभ हस्तांतरण (DBT)" : lang === 'hi' ? "प्रत्यक्ष लाभ हस्तांतरण (DBT)" : "Direct Benefit Transfer",
                                    desc: lang === 'mr' ? "पडताळणीनंतर सबसिडी थेट तुमच्या बँक खात्यात जमा केली जाते." : lang === 'hi' ? "सत्यापन के बाद सब्सिडी सीधे आपके बैंक खाते में जमा की जाती है।" : "Subsidy is directly credited to your bank account after verification."
                                },
                                {
                                    title: lang === 'mr' ? "प्रमाणित किंमत" : lang === 'hi' ? "मानकीकृत मूल्य निर्धारण" : "Standardized Pricing",
                                    desc: lang === 'mr' ? "सरकार मान्यताप्राप्त विक्रेत्यांद्वारे योग्य किंमत सुनिश्चित करते." : lang === 'hi' ? "सरकार सूचीबद्ध विक्रेताओं के माध्यम से उचित मूल्य सुनिश्चित करती है।" : "Government ensures fair pricing through empaneled vendors."
                                },
                                {
                                    title: lang === 'mr' ? "गुणवत्तेची खात्री" : lang === 'hi' ? "गुणवत्ता आश्वासन" : "Quality Assurance",
                                    desc: lang === 'mr' ? "पॅनेल आणि इनव्हर्टर यांसारखे घटक MNRE मानकांनुसार असणे आवश्यक आहे." : lang === 'hi' ? "पैनल और इनवर्टर जैसे घटकों को MNRE मानकों को पूरा करना चाहिए।" : "Components like panels and inverters must meet MNRE standards."
                                }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-5 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-[#1a4a8e]/20 transition-all">
                                    <div className="bg-blue-100 text-[#1a4a8e] p-3 rounded-xl h-fit">
                                        <Info size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-lg mb-1">{item.title}</h4>
                                        <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 order-1 md:order-2">
                        <div className="rounded-3xl overflow-hidden shadow-2xl aspect-square relative group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#1a4a8e]/30 to-transparent z-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1000"
                                alt="Solar benefit"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute bottom-6 left-6 right-6 z-20 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                                <p className="text-white font-medium italic text-lg text-center">
                                    {lang === 'mr' ? "\"स्वच्छ ऊर्जा, समृद्ध महाराष्ट्र\"" : lang === 'hi' ? "\"स्वच्छ ऊर्जा, समृद्ध भारत\"" : "\"Clean Energy, Prosperous Future\""}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SchemesPage;
