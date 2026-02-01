import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    monthlyBill: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', monthlyBill: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a4a8e] mb-4">
            Get Your Free Solar Assessment
          </h2>
          <p className="text-xl text-gray-600">
            Find out how much you can save with solar energy. No obligation, completely free.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-100"
        >
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a4a8e] focus:border-transparent transition-all duration-200 outline-none"
                  placeholder="Raj Patil"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a4a8e] focus:border-transparent transition-all duration-200 outline-none"
                  placeholder="+91 xxx xxx xxxx"
                />
              </div>

              <div>
                <label
                  htmlFor="monthlyBill"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Average Monthly Electricity Bill (VND) *
                </label>
                <input
                  type="number"
                  id="monthlyBill"
                  name="monthlyBill"
                  required
                  value={formData.monthlyBill}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a4a8e] focus:border-transparent transition-all duration-200 outline-none"
                  placeholder="2,000"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#f39200] text-white py-4 rounded-lg hover:bg-[#e08500] transition-all duration-200 font-bold text-lg shadow-lg hover:shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                <Send size={20} />
                Get Free Quote
              </button>

              <p className="text-center text-sm text-gray-500 mt-4">
                By submitting this form, you agree to be contacted by VN Solar Energy Solution.
              </p>
            </form>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-[#228b22] rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#1a4a8e] mb-3">Thank You!</h3>
              <p className="text-gray-600 text-lg">
                We've received your request. Our solar consultant will contact you within 24 hours
                to schedule your free assessment.
              </p>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <p className="text-3xl font-bold text-[#f39200] mb-2">24/7</p>
            <p className="text-gray-600">Customer Support</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <p className="text-3xl font-bold text-[#f39200] mb-2">25 Years</p>
            <p className="text-gray-600">System Warranty</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <p className="text-3xl font-bold text-[#f39200] mb-2">90%</p>
            <p className="text-gray-600">Average Savings</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LeadForm;
