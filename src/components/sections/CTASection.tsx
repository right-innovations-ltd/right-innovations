'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

interface CTASectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  variant?: 'primary' | 'secondary';
}

const CTASection = ({
  title = 'Ready to Transform Your Business?',
  description = 'Let\'s discuss how AI automation can revolutionize your operations and drive growth.',
  buttonText = 'Book a Free Consultation',
  buttonLink = '/contact',
  variant = 'primary'
}: CTASectionProps) => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900/20 to-electric-violet/20" />
      <div className="absolute inset-0 bg-navy-950/80" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          {title}
        </h2>
        <p className="text-xl text-gray-300 mb-8">
          {description}
        </p>
        <Button size="lg" variant={variant === 'primary' ? 'primary' : 'secondary'} asChild>
          <a href={buttonLink} className="inline-flex items-center">
            {buttonText}
            <ArrowRight className="ml-2" size={20} />
          </a>
        </Button>
      </motion.div>
    </section>
  );
};

export default CTASection;
