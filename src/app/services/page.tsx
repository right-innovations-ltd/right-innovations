import { Metadata } from 'next';
import SectionHeader from '@/components/sections/SectionHeader';
import ServiceCard from '@/components/sections/ServiceCard';
import CTASection from '@/components/sections/CTASection';
import { services } from '@/data';

export const metadata: Metadata = {
  title: 'Services | Right Innovations - AI Automation Services',
  description: 'Comprehensive AI services including chatbots, voice agents, workflow automation, custom AI agents, and consulting.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-300">
              Comprehensive AI solutions designed to transform your business operations and drive measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* All Services */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Comprehensive AI Solutions"
            subtitle="What We Offer"
            description="From chatbots to complex workflow automation, we provide end-to-end AI services tailored to your needs."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Service Categories"
            subtitle="How We Can Help"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Customer Engagement',
                services: ['AI Chatbots', 'AI Voice Agents', 'WhatsApp Automation'],
                description: 'Enhance customer interactions with intelligent, 24/7 AI-powered communication channels.'
              },
              {
                title: 'Process Automation',
                services: ['AI Workflow Automation', 'RPA / Business Process Automation'],
                description: 'Streamline operations and reduce manual work with intelligent automation solutions.'
              },
              {
                title: 'Custom Development',
                services: ['Custom AI Agents', 'AI-Powered Web Apps'],
                description: 'Build tailored AI solutions designed specifically for your unique business requirements.'
              },
              {
                title: 'Integration & Analytics',
                services: ['CRM & ERP Integration', 'Data Analytics & Dashboards'],
                description: 'Connect your systems and gain actionable insights from your data.'
              },
              {
                title: 'Strategic Services',
                services: ['AI Consulting & Strategy'],
                description: 'Get expert guidance on AI implementation, from strategy to execution.'
              }
            ].map((category, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-xl p-8 hover:border-primary-500/40 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-4">{category.title}</h3>
                <p className="text-gray-400 mb-6">{category.description}</p>
                <div className="flex flex-wrap gap-2">
                  {category.services.map((service, idx) => (
                    <span key={idx} className="px-3 py-1 bg-primary-500/20 text-primary-400 text-sm rounded-full border border-primary-500/30">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Why Choose Our Services"
            subtitle="Our Advantages"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Industry expertise across multiple sectors',
              'Proven track record of successful implementations',
              'Custom solutions tailored to your needs',
              'Comprehensive support and training',
              'Scalable solutions that grow with you',
              'Focus on measurable ROI and results'
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <p className="text-gray-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Get Started?"
        description="Let's discuss which services are right for your business."
        buttonText="Book a Consultation"
        buttonLink="/contact"
      />
    </>
  );
}
