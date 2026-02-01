import { Sun, Battery, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    icon: Sun,
    title: 'Premium Solar Panels',
    description:
      'Tier-1 monocrystalline panels with 25-year performance warranty. Highest efficiency ratings for maximum energy production even in low-light conditions.',
  },
  {
    icon: Battery,
    title: 'Advanced Energy Storage',
    description:
      'Cutting-edge lithium-ion battery systems that store excess energy for use during peak hours or power outages. Smart energy management included.',
  },
  {
    icon: Shield,
    title: 'Complete Protection',
    description:
      'Comprehensive insurance coverage, weather-resistant installation, and 24/7 monitoring. Industry-leading 25-year warranty on all components.',
  },
];

const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2"
    >
      <div className="bg-gradient-to-br from-[#1a4a8e] to-[#2563a8] w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg">
        <feature.icon size={32} className="text-white" />
      </div>
      <h3 className="text-2xl font-bold text-[#1a4a8e] mb-4">{feature.title}</h3>
      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
    </motion.div>
  );
};

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="solutions" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a4a8e] mb-4">
            Why Choose VN Solar?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry-leading technology, unmatched warranty coverage, and expert installation
            for your peace of mind.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
