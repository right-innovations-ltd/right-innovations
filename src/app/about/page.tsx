import { Metadata } from 'next';
import SectionHeader from '@/components/sections/SectionHeader';
import CTASection from '@/components/sections/CTASection';
import { Award, Users, Target, Lightbulb, Shield, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Right Innovations - AI Automation Agency',
  description: 'Learn about Right Innovations, our mission, values, and the team behind cutting-edge AI automation solutions.',
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              About Right Innovations
            </h1>
            <p className="text-xl text-gray-300">
              We're on a mission to democratize AI automation and help businesses of all sizes leverage intelligent technology to scale efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
              <p className="text-gray-400 mb-4">
                Founded in 2023, Right Innovations emerged from a simple observation: while AI technology was advancing rapidly, most businesses struggled to implement it effectively. We saw an opportunity to bridge this gap.
              </p>
              <p className="text-gray-400 mb-4">
                Our founders, with backgrounds in AI research, enterprise software, and business consulting, came together with a shared vision: make AI automation accessible, practical, and results-driven for businesses worldwide.
              </p>
              <p className="text-gray-400">
                Today, we've helped dozens of companies across industries transform their operations, reduce costs, and deliver exceptional customer experiences through intelligent automation.
              </p>
            </div>
            <div className="bg-navy-900/50 border border-gray-800 rounded-xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '50+', label: 'Clients Served' },
                  { value: '200+', label: 'Projects Delivered' },
                  { value: '95%', label: 'Client Satisfaction' },
                  { value: '24/7', label: 'Support Available' }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-primary-400 mb-1">{stat.value}</div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Mission & Vision"
            subtitle="What Drives Us"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-navy-900/50 border border-gray-800 rounded-xl p-8">
              <Target className="text-primary-500 mb-4" size={40} />
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400">
                To empower businesses with intelligent automation solutions that drive efficiency, reduce costs, and create sustainable competitive advantages. We believe every organization deserves access to cutting-edge AI technology.
              </p>
            </div>
            <div className="bg-navy-900/50 border border-gray-800 rounded-xl p-8">
              <Lightbulb className="text-primary-500 mb-4" size={40} />
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400">
                To become the world's most trusted partner for AI automation, known for delivering measurable results, exceptional service, and innovative solutions that help businesses thrive in the digital age.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Values"
            subtitle="Core Principles"
            description="The values that guide everything we do."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: 'Integrity',
                description: 'We operate with transparency and honesty, building trust through our actions.'
              },
              {
                icon: Zap,
                title: 'Innovation',
                description: 'We continuously explore new technologies and approaches to deliver better solutions.'
              },
              {
                icon: Users,
                title: 'Client Success',
                description: 'Your success is our success. We measure ourselves by the results we deliver.'
              },
              {
                icon: Award,
                title: 'Excellence',
                description: 'We strive for excellence in everything we do, from code to communication.'
              },
              {
                icon: Target,
                title: 'Results-Driven',
                description: 'We focus on outcomes that matter, not just features and functionality.'
              },
              {
                icon: Lightbulb,
                title: 'Continuous Learning',
                description: 'We invest in our team\'s growth to stay at the forefront of AI technology.'
              }
            ].map((value, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-xl p-6 hover:border-primary-500/40 transition-all duration-300">
                <value.icon className="text-primary-500 mb-4" size={32} />
                <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Team"
            subtitle="Meet the Experts"
            description="A diverse team of AI specialists, engineers, and business consultants passionate about automation."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Alex Johnson', role: 'CEO & Founder', bio: '15+ years in AI and enterprise software' },
              { name: 'Sarah Chen', role: 'CTO', bio: 'Former Google AI researcher' },
              { name: 'Michael Rodriguez', role: 'Head of Engineering', bio: 'Expert in scalable AI systems' },
              { name: 'Emily Watson', role: 'Head of Client Success', bio: '10+ years in consulting' }
            ].map((member, index) => (
              <div key={index} className="bg-navy-900/50 border border-gray-800 rounded-xl p-6 text-center hover:border-primary-500/40 transition-all duration-300">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-600 to-electric-violet flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{member.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-primary-400 text-sm mb-2">{member.role}</p>
                <p className="text-gray-500 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Work Together?"
        description="Let's discuss how we can help transform your business with AI automation."
        buttonText="Get in Touch"
        buttonLink="/contact"
      />
    </>
  );
}
