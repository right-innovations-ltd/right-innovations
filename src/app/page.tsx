import { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import SectionHeader from '@/components/sections/SectionHeader';
import ServiceCard from '@/components/sections/ServiceCard';
import SolutionCard from '@/components/sections/SolutionCard';
import CaseStudyCard from '@/components/sections/CaseStudyCard';
import TestimonialCard from '@/components/sections/TestimonialCard';
import ProcessSteps from '@/components/sections/ProcessSteps';
import TechStack from '@/components/sections/TechStack';
import FAQAccordion from '@/components/sections/FAQAccordion';
import CTASection from '@/components/sections/CTASection';
import { services, solutions, caseStudies, testimonials, faqs, processSteps, techStack } from '@/data';
import { ArrowRight, CheckCircle2, Users, Award, Clock, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Home | Right Innovations - AI Automation Agency',
  description: 'Transform your business with intelligent AI automation. Expert AI consulting, chatbots, workflow automation, and custom AI solutions.',
};

export default function Home() {
  return (
    <>
      <Hero />

      {/* Trusted By Section */}
      <section className="py-16 bg-navy-900/30 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 mb-8 text-sm uppercase tracking-wider">Trusted by innovative companies</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="text-2xl font-bold text-gray-400">
                Company {i}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Services"
            subtitle="What We Offer"
            description="Comprehensive AI solutions tailored to transform your business operations and drive growth."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Why Choose Right Innovations"
            subtitle="Our Advantages"
            description="We combine cutting-edge AI technology with deep business expertise to deliver exceptional results."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Expert Team',
                description: 'Our team consists of AI specialists with years of experience in enterprise automation.'
              },
              {
                icon: Clock,
                title: 'Fast Implementation',
                description: 'We deliver results quickly without compromising on quality or security.'
              },
              {
                icon: Globe,
                title: 'Global Reach',
                description: 'Serving clients worldwide with 24/7 support and multi-language capabilities.'
              },
              {
                icon: Users,
                title: 'Client-Centric',
                description: 'We prioritize your business goals and tailor solutions to your specific needs.'
              },
              {
                icon: CheckCircle2,
                title: 'Proven Results',
                description: 'Track record of delivering measurable ROI for our clients across industries.'
              },
              {
                icon: ArrowRight,
                title: 'Scalable Solutions',
                description: 'Build solutions that grow with your business and adapt to changing needs.'
              }
            ].map((item, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-xl p-6 hover:border-primary-500/40 transition-all duration-300">
                <item.icon className="text-primary-500 mb-4" size={32} />
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Workflow Automation */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="AI Workflow Automation"
            subtitle="Streamline Your Operations"
            description="Automate complex business processes with intelligent workflows that learn and adapt."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.slice(0, 8).map((solution, index) => (
              <SolutionCard key={solution.id} solution={solution} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Success Stories"
            subtitle="Case Studies"
            description="See how we've helped businesses transform their operations with AI automation."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((caseStudy, index) => (
              <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Process"
            subtitle="How We Work"
            description="A proven methodology that ensures successful AI implementation and measurable results."
          />
          <ProcessSteps steps={processSteps} />
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Technology Stack"
            subtitle="Tools & Technologies"
            description="We leverage the latest AI technologies and platforms to build robust, scalable solutions."
          />
          <TechStack techStack={techStack} />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="What Our Clients Say"
            subtitle="Testimonials"
            description="Hear from businesses that have transformed their operations with our AI solutions."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-navy-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Frequently Asked Questions"
            subtitle="FAQ"
            description="Find answers to common questions about our AI automation services."
          />
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      {/* Final CTA */}
      <CTASection />
    </>
  );
}
