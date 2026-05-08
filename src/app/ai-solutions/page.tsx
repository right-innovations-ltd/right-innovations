import { Metadata } from 'next';
import SectionHeader from '@/components/sections/SectionHeader';
import SolutionCard from '@/components/sections/SolutionCard';
import CTASection from '@/components/sections/CTASection';
import { solutions } from '@/data';

export const metadata: Metadata = {
  title: 'AI Solutions | Right Innovations - Industry-Specific AI Solutions',
  description: 'Industry-specific AI solutions for sales, customer support, lead generation, e-commerce, healthcare, and more.',
};

export default function AISolutionsPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              AI Solutions
            </h1>
            <p className="text-xl text-gray-300">
              Industry-specific AI solutions designed to address your unique business challenges and drive measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* All Solutions */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Industry Solutions"
            subtitle="Tailored for Your Business"
            description="Explore our comprehensive suite of AI solutions designed for specific industries and use cases."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {solutions.map((solution, index) => (
              <SolutionCard key={solution.id} solution={solution} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Solutions */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Featured Solutions"
            subtitle="Most Popular"
            description="Our most requested and impactful AI solutions."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                title: 'Sales Automation',
                description: 'Transform your sales process with AI-powered lead scoring, automated follow-ups, and intelligent pipeline management. Our sales automation solution helps your team focus on closing deals while AI handles routine tasks.',
                features: ['Automated lead scoring', 'Intelligent follow-up sequences', 'Pipeline management', 'Sales forecasting', 'CRM integration'],
                icon: '📈'
              },
              {
                title: 'Customer Support Automation',
                description: 'Provide instant, accurate support 24/7 with AI that understands customer intent, resolves common issues, and escalates complex cases to human agents. Reduce response times and improve satisfaction scores.',
                features: ['Instant responses', 'Multi-channel support', 'Knowledge base integration', 'Sentiment analysis', 'Seamless human handoff'],
                icon: '🎧'
              },
              {
                title: 'E-commerce Automation',
                description: 'Enhance your online store with AI for personalized product recommendations, inventory optimization, and automated customer service. Increase conversion rates and average order value.',
                features: ['Product recommendations', 'Inventory optimization', 'Price optimization', 'Customer segmentation', 'Abandoned cart recovery'],
                icon: '🛒'
              },
              {
                title: 'Healthcare Assistant',
                description: 'Improve patient experience with AI for appointment scheduling, symptom assessment, and follow-up automation. Reduce administrative burden and improve patient outcomes.',
                features: ['Appointment scheduling', 'Patient reminders', 'Symptom assessment', 'Triage support', 'Follow-up automation'],
                icon: '🏥'
              }
            ].map((solution, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-xl p-8 hover:border-primary-500/40 transition-all duration-300">
                <div className="text-4xl mb-4">{solution.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{solution.title}</h3>
                <p className="text-gray-400 mb-6">{solution.description}</p>
                <div className="space-y-2">
                  {solution.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Industries We Serve"
            subtitle="Across Sectors"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              'Retail', 'Healthcare', 'Finance', 'Real Estate', 'Education', 'SaaS',
              'E-commerce', 'Manufacturing', 'Legal', 'Travel', 'Hospitality', 'Logistics'
            ].map((industry, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-lg p-4 text-center hover:border-primary-500/40 transition-all duration-300">
                <span className="text-gray-300 font-medium">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Need a Custom Solution?"
        description="Let's discuss how we can build an AI solution tailored to your specific industry and requirements."
        buttonText="Contact Us"
        buttonLink="/contact"
      />
    </>
  );
}
