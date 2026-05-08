import { Metadata } from 'next';
import SectionHeader from '@/components/sections/SectionHeader';
import CaseStudyCard from '@/components/sections/CaseStudyCard';
import CTASection from '@/components/sections/CTASection';
import { caseStudies } from '@/data';

export const metadata: Metadata = {
  title: 'Case Studies | Right Innovations - AI Success Stories',
  description: 'Explore our success stories and see how we\'ve helped businesses transform with AI automation.',
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Case Studies
            </h1>
            <p className="text-xl text-gray-300">
              Real results from real businesses. See how our AI solutions have transformed operations and driven growth across industries.
            </p>
          </div>
        </div>
      </section>

      {/* All Case Studies */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Success Stories"
            subtitle="Our Impact"
            description="Detailed case studies showcasing the measurable results we've delivered for our clients."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((caseStudy, index) => (
              <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Case Studies */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="In-Depth Analysis"
            subtitle="Detailed Results"
          />
          <div className="space-y-12">
            {caseStudies.map((caseStudy, index) => (
              <div key={caseStudy.id} className="bg-navy-900/50 border border-gray-800 rounded-xl p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-sm rounded-full border border-primary-500/30">
                        {caseStudy.industry}
                      </span>
                      {caseStudy.tags.map((tag: string, idx: number) => (
                        <span key={idx} className="px-3 py-1 bg-navy-800 text-gray-400 text-sm rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{caseStudy.title}</h3>
                    <p className="text-primary-400 mb-4">{caseStudy.client}</p>
                    <p className="text-gray-400 mb-6">{caseStudy.description}</p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Key Results</h4>
                    <div className="space-y-3">
                      {caseStudy.results.map((result: string, idx: number) => (
                        <div key={idx} className="flex items-center text-gray-300">
                          <span className="w-2 h-2 rounded-full bg-green-500 mr-3" />
                          {result}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Overview */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Impact by the Numbers"
            subtitle="Measurable Results"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '80%', label: 'Average Efficiency Gain' },
              { value: '60%', label: 'Cost Reduction' },
              { value: '45%', label: 'Conversion Increase' },
              { value: '99%', label: 'Client Satisfaction' }
            ].map((stat, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-xl p-8 text-center">
                <div className="text-4xl font-bold text-primary-400 mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Want Similar Results?"
        description="Let's discuss how we can help achieve your business goals with AI automation."
        buttonText="Start Your Project"
        buttonLink="/contact"
      />
    </>
  );
}
