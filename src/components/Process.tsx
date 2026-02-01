import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ClipboardCheck, Ruler, Wrench, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: ClipboardCheck,
    title: 'Free Consultation',
    description:
      'Schedule a no-obligation consultation where we assess your energy needs and property. Get a detailed cost-benefit analysis and ROI projection.',
  },
  {
    icon: Ruler,
    title: 'Custom Design',
    description:
      'Our engineers create a tailored solar system design optimized for your roof orientation, shading, and energy consumption patterns.',
  },
  {
    icon: Wrench,
    title: 'Professional Installation',
    description:
      'Certified technicians install your system with minimal disruption. Most residential installations complete in 2-3 days.',
  },
  {
    icon: CheckCircle,
    title: 'Activation & Monitoring',
    description:
      'System activation, grid connection, and setup of 24/7 monitoring. Start saving immediately with real-time energy tracking.',
  },
];

const StepCard = ({ step, index }: { step: typeof steps[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative"
    >
      <div className="flex items-start gap-6">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-gradient-to-br from-[#f39200] to-[#e08500] rounded-full flex items-center justify-center shadow-lg">
            <step.icon size={28} className="text-white" />
          </div>
        </div>
        <div className="flex-1 bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
          <div className="absolute -left-2 top-8 w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-[#1a4a8e] shadow-md border-4 border-[#f39200]">
            {index + 1}
          </div>
          <h3 className="text-xl font-bold text-[#1a4a8e] mb-3 ml-6">{step.title}</h3>
          <p className="text-gray-600 leading-relaxed ml-6">{step.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="process" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a4a8e] mb-4">
            Our Simple Process
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From initial consultation to full system activation in just 4 easy steps.
          </p>
        </motion.div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <StepCard key={index} step={step} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-[#228b22] text-white rounded-2xl p-8 shadow-xl">
            <p className="text-2xl font-bold mb-2">Average Installation: 14 Days</p>
            <p className="text-white/90">From consultation to fully operational system</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
