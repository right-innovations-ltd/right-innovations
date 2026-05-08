'use client';

import { motion } from 'framer-motion';
import { Cpu, Database, Globe, Code, Server, BarChart3 } from 'lucide-react';
import { TechStack as TechStackType } from '@/types';

interface TechStackProps {
  techStack: TechStackType[];
}

const iconMap: Record<string, any> = {
  'AI & Machine Learning': Cpu,
  'Frontend': Globe,
  'Backend': Code,
  'Integrations': Database,
  'Infrastructure': Server,
  'Analytics': BarChart3
};

const TechStack = ({ techStack }: TechStackProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {techStack.map((category, index) => {
        const Icon = iconMap[category.category] || Cpu;
        return (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-navy-900/50 border border-gray-800 rounded-xl p-6 hover:border-primary-500/40 transition-all duration-300"
          >
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center mr-3">
                <Icon className="text-primary-400" size={20} />
              </div>
              <h3 className="text-lg font-semibold text-white">{category.category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-navy-800 text-gray-300 text-sm rounded-full border border-gray-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default TechStack;
