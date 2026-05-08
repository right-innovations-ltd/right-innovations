'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard = ({ service, index }: ServiceCardProps) => {
  return (
    <Card hover className="group">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary-600 to-electric-violet flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <span className="text-white text-2xl font-bold">{service.title[0]}</span>
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
        <p className="text-gray-400 mb-4">{service.description}</p>
        <ul className="space-y-2">
          {service.features.slice(0, 3).map((feature, idx) => (
            <li key={idx} className="flex items-center text-sm text-gray-500">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-2" />
              {feature}
            </li>
          ))}
        </ul>
      </motion.div>
    </Card>
  );
};

export default ServiceCard;
