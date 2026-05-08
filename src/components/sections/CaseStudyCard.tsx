'use client';

import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import Card from '@/components/ui/Card';
import { CaseStudy } from '@/types';
import Badge from '@/components/ui/Badge';

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  index: number;
}

const CaseStudyCard = ({ caseStudy, index }: CaseStudyCardProps) => {
  return (
    <Card hover className="group overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="h-full flex flex-col"
      >
        <div className="aspect-video bg-gradient-to-br from-navy-800 to-navy-900 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full bg-navy-900/50 flex items-center justify-center">
            <TrendingUp className="text-primary-500/50" size={48} />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {caseStudy.tags.map((tag, idx) => (
            <Badge key={idx} variant="primary">{tag}</Badge>
          ))}
        </div>
        <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
          {caseStudy.title}
        </h3>
        <p className="text-gray-400 text-sm mb-3">{caseStudy.client}</p>
        <p className="text-gray-500 text-sm mb-4 flex-grow">{caseStudy.description}</p>
        <div className="space-y-2">
          {caseStudy.results.slice(0, 2).map((result, idx) => (
            <div key={idx} className="flex items-center text-sm text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2" />
              {result}
            </div>
          ))}
        </div>
      </motion.div>
    </Card>
  );
};

export default CaseStudyCard;
