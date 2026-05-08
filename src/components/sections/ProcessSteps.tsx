'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { ProcessStep } from '@/types';

interface ProcessStepsProps {
  steps: ProcessStep[];
}

const ProcessSteps = ({ steps }: ProcessStepsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {steps.map((step, index) => (
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="relative"
        >
          <div className="bg-navy-900/50 border border-gray-800 rounded-xl p-6 hover:border-primary-500/40 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-600 to-electric-violet flex items-center justify-center">
                <span className="text-white font-bold text-xl">{index + 1}</span>
              </div>
              <CheckCircle2 className="text-primary-500" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
            <p className="text-gray-400 text-sm">{step.description}</p>
          </div>

          {/* Connector Line */}
          {index < steps.length - 1 && (
            <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-primary-500 to-transparent" />
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default ProcessSteps;
