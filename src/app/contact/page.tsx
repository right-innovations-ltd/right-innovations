import { Metadata } from 'next';
import SectionHeader from '@/components/sections/SectionHeader';
import ContactForm from '@/components/sections/ContactForm';
import CTASection from '@/components/sections/CTASection';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact | Right Innovations - Get in Touch',
  description: 'Contact Right Innovations for AI automation consulting. Schedule a free consultation to discuss your project.',
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-300">
              Ready to transform your business with AI automation? Let's discuss your project and how we can help you achieve your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Contact Us"
            subtitle="Start Your Journey"
            description="Fill out the form and our team will get back to you within 24 hours."
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            <div className="space-y-6">
              <div className="bg-navy-900/50 border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Mail className="text-primary-500 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="text-gray-400 text-sm">Email</div>
                      <a href="mailto:hello@rightinnovations.com" className="text-white hover:text-primary-400 transition-colors">
                        hello@rightinnovations.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Phone className="text-primary-500 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="text-gray-400 text-sm">Phone</div>
                      <a href="tel:+15551234567" className="text-white hover:text-primary-400 transition-colors">
                        +1 (555) 123-4567
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-primary-500 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="text-gray-400 text-sm">Address</div>
                      <div className="text-white">
                        123 Innovation Drive<br />
                        San Francisco, CA 94102
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="text-primary-500 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <div className="text-gray-400 text-sm">Business Hours</div>
                      <div className="text-white">
                        Monday - Friday: 9AM - 6PM PST<br />
                        Saturday - Sunday: Closed
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-navy-900/50 border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Office Locations</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-white font-medium">San Francisco (HQ)</div>
                    <div className="text-gray-400 text-sm">123 Innovation Drive, CA 94102</div>
                  </div>
                  <div>
                    <div className="text-white font-medium">New York</div>
                    <div className="text-gray-400 text-sm">456 Tech Avenue, NY 10001</div>
                  </div>
                  <div>
                    <div className="text-white font-medium">London</div>
                    <div className="text-gray-400 text-sm">789 AI Street, London EC1A</div>
                  </div>
                </div>
              </div>

              <div className="bg-navy-900/50 border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  {['LinkedIn', 'Twitter', 'Facebook', 'Instagram'].map((social, index) => (
                    <a
                      key={index}
                      href="#"
                      className="w-10 h-10 rounded-lg bg-navy-800 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary-500 transition-all duration-200"
                    >
                      <span className="text-sm">{social[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Why Work With Us"
            subtitle="Our Promise"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Expert Team',
                description: 'AI specialists with deep industry experience'
              },
              {
                title: 'Proven Results',
                description: 'Track record of delivering measurable ROI'
              },
              {
                title: 'Custom Solutions',
                description: 'Tailored to your specific business needs'
              },
              {
                title: 'Ongoing Support',
                description: 'Dedicated support throughout your journey'
              }
            ].map((item, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-xl p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-400 font-bold text-xl">{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Common Questions"
            subtitle="Contact FAQ"
          />
          <div className="space-y-4">
            {[
              {
                question: 'How quickly can you start my project?',
                answer: 'We typically start projects within 1-2 weeks of agreement. Timeline depends on project complexity and our current capacity.'
              },
              {
                question: 'Do you offer free consultations?',
                answer: 'Yes! We offer a free 30-minute consultation to discuss your needs and how we can help. Schedule one through our contact form.'
              },
              {
                question: 'What information do you need to get started?',
                answer: 'We\'ll need details about your current processes, goals, budget, and timeline. Our discovery process helps gather this information efficiently.'
              },
              {
                question: 'Can you work with our existing systems?',
                answer: 'Absolutely. We specialize in integrating AI solutions with existing platforms and can work with your current tech stack.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-lg p-6">
                <h4 className="text-white font-medium mb-2">{faq.question}</h4>
                <p className="text-gray-400 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Transform Your Business?"
        description="Let's discuss how AI automation can revolutionize your operations."
        buttonText="Book a Free Consultation"
        buttonLink="/contact"
      />
    </>
  );
}
