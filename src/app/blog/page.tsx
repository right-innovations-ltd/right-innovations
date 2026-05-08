import { Metadata } from 'next';
import Link from 'next/link';
import SectionHeader from '@/components/sections/SectionHeader';
import CTASection from '@/components/sections/CTASection';
import { blogPosts } from '@/data';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const longDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

const shortDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

export const metadata: Metadata = {
  title: 'Blog | Right Innovations - AI Insights & Resources',
  description: 'Stay updated with the latest AI trends, insights, and best practices for business automation.',
};

export default function BlogPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Blog & Insights
            </h1>
            <p className="text-xl text-gray-300">
              Expert insights on AI automation, industry trends, and practical guides to help you leverage AI for business success.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Featured Article"
            subtitle="Editor's Pick"
          />
          <div className="bg-navy-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-primary-500/40 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center">
                <div className="text-6xl">📊</div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-sm rounded-full border border-primary-500/30">
                    {blogPosts[0].category}
                  </span>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar size={16} className="mr-2" />
                    {longDateFormatter.format(new Date(blogPosts[0].date))}
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">{blogPosts[0].title}</h2>
                <p className="text-gray-400 mb-6">{blogPosts[0].excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock size={16} className="mr-2" />
                    {blogPosts[0].readTime}
                  </div>
                  <Link
                    href={`/blog/${blogPosts[0].id}`}
                    className="text-primary-400 hover:text-primary-300 font-medium inline-flex items-center"
                  >
                    Read More
                    <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Latest Articles"
            subtitle="Recent Posts"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(1).map((post, index) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="bg-navy-900/50 border border-gray-800 rounded-xl overflow-hidden hover:border-primary-500/40 transition-all duration-300 group"
              >
                <div className="aspect-video bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center">
                  <div className="text-4xl">📝</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-primary-500/20 text-primary-400 text-xs rounded-full border border-primary-500/30">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-xs">{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{post.author}</span>
                    <span className="text-gray-500">
                      {shortDateFormatter.format(new Date(post.date))}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Browse by Category"
            subtitle="Topics"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['AI Trends', 'Strategy', 'Analytics', 'Ethics', 'Customer Service', 'Case Studies'].map((category, index) => (
              <Link
                key={index}
                href={`/blog?category=${category.toLowerCase().replace(' ', '-')}`}
                className="bg-navy-900/50 border border-gray-800 rounded-lg p-4 text-center hover:border-primary-500/40 transition-all duration-300 group"
              >
                <span className="text-gray-300 group-hover:text-primary-400 transition-colors">{category}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-navy-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-900/20 to-electric-violet/20 border border-primary-500/30 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Stay Updated</h2>
            <p className="text-gray-400 mb-6">
              Get the latest AI insights and automation tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-navy-900/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-electric-violet text-white rounded-lg font-semibold hover:from-primary-700 hover:to-electric-violet transition-all duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Have Questions?"
        description="Our team is here to help you navigate AI automation for your business."
        buttonText="Contact Us"
        buttonLink="/contact"
      />
    </>
  );
}
