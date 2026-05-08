'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import Card from '@/components/ui/Card';
import { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

const TestimonialCard = ({ testimonial, index }: TestimonialCardProps) => {
  return (
    <Card hover>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <Quote className="text-primary-500 mb-4" size={24} />
        <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-600 to-electric-violet flex items-center justify-center mr-4">
            <span className="text-white font-bold">{testimonial.name.split(' ').map(n => n[0]).join('')}</span>
          </div>
          <div>
            <div className="text-white font-semibold">{testimonial.name}</div>
            <div className="text-gray-500 text-sm">{testimonial.role}, {testimonial.company}</div>
          </div>
        </div>
      </motion.div>
    </Card>
  );
};

export default TestimonialCard;
