import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Zap } from 'lucide-react';

const projects = [
  {
    image: '/rooftop_1.png',
    title: 'Residential Installation - Jalgaon',
    location: 'Khote Nagar, Jalgaon',
    capacity: '3.5 kW',
    description: 'Complete rooftop solar system for family home.',
  },
  {
    image: '/rooftop_2.png',
    title: 'Residential Installation - Jalgaon',
    location: 'Primplala, Jalgaon',
    capacity: '3.3 kW',
    description: 'Home solar solution with net metering.',
  },
  {
    image: '/rooftop_3.png',
    title: 'Residential Installation - Mhasawad',
    location: 'Mhasawad, Jalgaon',
    capacity: '5.0 kW',
    description: 'High-efficiency rooftop solar for modern villa.',
  },
];



const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
        <div className="flex items-center gap-4 text-sm mb-3">
          <div className="flex items-center gap-1">
            <MapPin size={16} />
            <span>{project.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap size={16} className="text-[#f39200]" />
            <span className="font-semibold">{project.capacity}</span>
          </div>
        </div>
        <p className="text-white/90 text-sm">{project.description}</p>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a4a8e] mb-4">
            Our Recent Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming energy consumption across Maharashtra with cutting-edge solar installations.
          </p>

        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-[#1a4a8e] to-[#2563a8] rounded-2xl p-8 text-white">
            <p className="text-3xl font-bold mb-2">500+ Installations</p>
            <p className="text-white/90">Trusted by homeowners and businesses across Jalgaon District</p>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
