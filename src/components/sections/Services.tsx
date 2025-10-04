'use client';

import { motion } from 'framer-motion';
import ServiceCard from '@/components/ui/ServiceCard';
import { Service } from '@/types';

const services: Service[] = [
  {
    id: '1',
    title: 'Web Development',
    description: 'Custom web applications built with cutting-edge technologies for optimal performance and user experience.',
    icon: '🌐',
    features: ['React/Next.js', 'Responsive Design', 'SEO Optimization', 'Performance Tuning'],
    color: '#00D4FF',
  },
  {
    id: '2',
    title: 'E-Commerce Solutions',
    description: 'Scalable online stores with secure payment integration and inventory management systems.',
    icon: '🛒',
    features: ['Shopify/WooCommerce', 'Payment Gateway', 'Inventory Management', 'Analytics'],
    color: '#7B2FFF',
  },
  {
    id: '3',
    title: 'AI Integration',
    description: 'Implement artificial intelligence solutions to automate processes and enhance decision-making.',
    icon: '🤖',
    features: ['Machine Learning', 'Natural Language Processing', 'Computer Vision', 'Predictive Analytics'],
    color: '#FF006E',
  },
  {
    id: '4',
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile applications that deliver seamless experiences across devices.',
    icon: '📱',
    features: ['React Native', 'Flutter', 'iOS/Android', 'App Store Deployment'],
    color: '#00FF88',
  },
  {
    id: '5',
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and migration services for modern businesses.',
    icon: '☁️',
    features: ['AWS/Azure/GCP', 'Serverless Architecture', 'DevOps', 'Monitoring'],
    color: '#0066FF',
  },
  {
    id: '6',
    title: 'UI/UX Design',
    description: 'User-centered design solutions that combine aesthetics with functionality.',
    icon: '🎨',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    color: '#FFD700',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(0,212,255,0.1) 35px, rgba(0,212,255,0.1) 70px)`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-space-grotesk text-white mb-4">
            Our Services
          </h2>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Comprehensive Digital Solutions Tailored to Your Needs
          </p>
          
          {/* Animated underline */}
          <motion.div
            className="w-32 h-1 bg-gradient-primary mx-auto mt-6"
            initial={{ width: 0 }}
            whileInView={{ width: 128 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-silver mb-6">
            Need something specific? Let's discuss your project requirements.
          </p>
          <button className="px-8 py-4 bg-gradient-primary text-white font-semibold rounded-full hover:scale-105 transition-transform duration-300">
            Get Custom Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}