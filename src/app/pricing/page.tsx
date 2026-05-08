import { Metadata } from 'next';
import SectionHeader from '@/components/sections/SectionHeader';
import CTASection from '@/components/sections/CTASection';
import { pricingPlans } from '@/data';
import { Check, X } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pricing | Right Innovations - AI Automation Pricing',
  description: 'Flexible pricing plans for AI automation services. Choose the right engagement model for your business.',
};

export default function PricingPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Pricing & Engagement Models
            </h1>
            <p className="text-xl text-gray-300">
              Flexible pricing options designed to fit businesses of all sizes. Choose the plan that aligns with your goals and budget.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Choose Your Plan"
            subtitle="Pricing Options"
            description="Transparent pricing with no hidden fees. All plans include core features and support."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={plan.id}
                className={`relative bg-navy-900/50 border rounded-xl p-8 ${
                  plan.popular
                    ? 'border-primary-500 shadow-xl shadow-primary-500/20'
                    : 'border-gray-800'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary-600 to-electric-violet text-white text-sm font-semibold px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-primary-400 mb-2">{plan.price}</div>
                  <p className="text-gray-400 text-sm">{plan.description}</p>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start">
                      <Check className="text-green-500 mr-3 mt-0.5 flex-shrink-0" size={18} />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary-600 to-electric-violet text-white hover:from-primary-700 hover:to-electric-violet'
                      : 'bg-navy-800 text-white hover:bg-navy-700 border border-gray-700'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="What's Included"
            subtitle="Standard Features"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Initial consultation and discovery',
              'Custom solution design',
              'Development and implementation',
              'Testing and quality assurance',
              'Training for your team',
              'Ongoing support and maintenance',
              'Performance monitoring',
              'Regular updates and improvements',
              'Access to knowledge base'
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Check className="text-green-500 flex-shrink-0" size={20} />
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Engagement Models"
            subtitle="How We Work"
            description="Choose the engagement model that fits your project needs and timeline."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Project-Based',
                description: 'Fixed scope and timeline for well-defined projects with clear deliverables.',
                bestFor: 'Specific automation needs with defined requirements'
              },
              {
                title: 'Retainer',
                description: 'Ongoing support and development with monthly hours and priority access.',
                bestFor: 'Continuous improvement and long-term partnerships'
              },
              {
                title: 'Custom Enterprise',
                description: 'Tailored engagement for large-scale implementations with dedicated resources.',
                bestFor: 'Enterprise clients with complex requirements'
              }
            ].map((model, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-xl p-8 hover:border-primary-500/40 transition-all duration-300">
                <h3 className="text-xl font-bold text-white mb-4">{model.title}</h3>
                <p className="text-gray-400 mb-4">{model.description}</p>
                <div className="text-sm text-gray-500">
                  <span className="font-medium">Best for:</span> {model.bestFor}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Pricing FAQ"
            subtitle="Common Questions"
          />
          <div className="space-y-4">
            {[
              {
                question: 'Can I upgrade my plan later?',
                answer: 'Yes, you can upgrade or downgrade your plan at any time. We\'ll prorate the difference and adjust your billing accordingly.'
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards, bank transfers, and can set up invoicing for enterprise clients. Payment terms are flexible based on your plan.'
              },
              {
                question: 'Is there a minimum commitment period?',
                answer: 'Starter and Growth plans have a 3-month minimum commitment. Enterprise plans have custom terms based on project scope and requirements.'
              },
              {
                question: 'What happens if I need more features?',
                answer: 'You can add additional features or services à la carte, or upgrade to a higher plan. We\'ll provide recommendations based on your needs.'
              },
              {
                question: 'Do you offer refunds?',
                answer: 'We offer a satisfaction guarantee. If you\'re not happy with our service within the first 30 days, we\'ll work with you to make it right or provide a refund.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-lg overflow-hidden">
                <div className="px-6 py-4">
                  <h4 className="text-white font-medium mb-2">{faq.question}</h4>
                  <p className="text-gray-400 text-sm">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Get Started?"
        description="Contact us to discuss the best plan for your needs and get a custom quote."
        buttonText="Request a Quote"
        buttonLink="/contact"
      />
    </>
  );
}
