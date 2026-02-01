import { useState } from 'react';
import { Phone, MessageCircle, X, ChevronUp, Mail } from 'lucide-react';

const ContactFloating = () => {
    const [isOpen, setIsOpen] = useState(false);

    const contactOptions = [
        {
            icon: <Phone className="w-5 h-5" />,
            label: 'Call Us',
            value: 'Not Available',
            href: 'tel:+910000000000',
            color: 'bg-blue-600',
        },
        {
            icon: <MessageCircle className="w-5 h-5" />,
            label: 'WhatsApp',
            value: 'Not Available',
            href: 'https://wa.me/+910000000000',
            color: 'bg-green-600',
        },
        {
            icon: <Mail className="w-5 h-5" />,
            label: 'Email',
            value: 'Not Available',
            href: 'mailto:',
            color: 'bg-orange-600',
        }
    ];

    return (
        <div className="fixed bottom-8 right-8 z-[9999] flex flex-col items-end gap-4">
            {/* Expanded Menu */}
            <div
                className={`flex flex-col gap-3 transition-all duration-300 transform ${isOpen ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95 pointer-events-none'
                    }`}
            >
                {contactOptions.map((option, index) => (
                    <a
                        key={index}
                        href={option.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 bg-white/90 backdrop-blur-md p-2 pr-4 rounded-full shadow-xl border border-white/20 hover:scale-105 transition-transform group"
                    >
                        <div className={`${option.color} p-2 rounded-full text-white shadow-lg group-hover:rotate-12 transition-transform`}>
                            {option.icon}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider leading-none">{option.label}</span>
                            <span className="text-sm font-semibold text-gray-800">{option.value}</span>
                        </div>
                    </a>
                ))}
            </div>

            {/* Main Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`relative group flex items-center justify-center gap-2 px-6 h-14 rounded-full shadow-2xl transition-all duration-500 transform ${isOpen ? 'bg-red-500 rotate-0 scale-110 px-4' : 'bg-gradient-to-tr from-yellow-400 to-orange-500 hover:scale-110'
                    }`}
            >
                {/* Pulse Ripple Effect */}
                {!isOpen && (
                    <>
                        <div className="absolute inset-0 rounded-full bg-orange-400 animate-ping opacity-25"></div>
                        <div className="absolute inset-0 rounded-full bg-orange-400 animate-pulse opacity-20"></div>
                    </>
                )}

                <div className="relative text-white flex items-center gap-2">
                    {isOpen ? (
                        <X className="w-7 h-7" />
                    ) : (
                        <>
                            <Phone className="w-6 h-6 animate-bounce" />
                            <span className="font-bold tracking-wide whitespace-nowrap">Contact Us</span>
                            <ChevronUp className="w-4 h-4" />
                        </>
                    )}
                </div>
            </button>

            {/* Label Tooltip (visible only when closed) */}
            {!isOpen && (
                <div className="absolute bottom-20 right-0 group-hover:opacity-100 opacity-0 transition-opacity bg-gray-900 text-white text-xs py-1 px-3 rounded-lg whitespace-nowrap pointer-events-none">
                    Contact Us
                </div>
            )}
        </div>
    );
};

export default ContactFloating;
