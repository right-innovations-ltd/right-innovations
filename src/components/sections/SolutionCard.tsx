'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import { Solution } from '@/types';

interface SolutionCardProps {
  solution: Solution;
  index: number;
}

const SolutionCard = ({ solution, index }: SolutionCardProps) => {
  return (
    <Card hover gradient>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <div className="w-12 h-12 rounded-lg bg-primary-500/20 flex items-center justify-center mb-4">
          <span className="text-primary-400 text-xl font-bold">{solution.title[0]}</span>
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{solution.title}</h3>
        <p className="text-gray-400 text-sm mb-4">{solution.description}</p>
        <div className="space-y-2">
          {solution.useCases.slice(0, 2).map((useCase, idx) => (
            <div key={idx} className="flex items-start text-xs text-gray-500">
              <span className="w-1 h-1 rounded-full bg-primary-500 mr-2 mt-1.5 flex-shrink-0" />
              {useCase}
            </div>
          ))}
        </div>
      </motion.div>
    </Card>
  );
};

export default SolutionCard;
