import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import CTASection from '@/components/sections/CTASection';
import { blogPosts } from '@/data';

type BlogPostPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const longDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function getBlogPost(id: string) {
  return blogPosts.find((post) => post.id === id);
}

function buildArticleSections(content: string) {
  const paragraphs = content.split('...').map((part) => part.trim()).filter(Boolean);

  if (paragraphs.length > 0) {
    return paragraphs.map((paragraph) =>
      paragraph.endsWith('.') ? paragraph : `${paragraph}.`
    );
  }

  return [content];
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = getBlogPost(id);

  if (!post) {
    return {
      title: 'Post Not Found | Right Innovations',
    };
  }

  return {
    title: `${post.title} | Right Innovations`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { id } = await params;
  const post = getBlogPost(id);

  if (!post) {
    notFound();
  }

  const articleSections = buildArticleSections(post.content);

  return (
    <>
      <section className="pt-32 pb-16 bg-hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-primary-400 hover:text-primary-300 transition-colors mb-8"
          >
            <ArrowLeft size={18} className="mr-2" />
            Back to Blog
          </Link>

          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-sm rounded-full border border-primary-500/30">
              {post.category}
            </span>
            <div className="flex items-center text-gray-400 text-sm">
              <Calendar size={16} className="mr-2" />
              {longDateFormatter.format(new Date(post.date))}
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <Clock size={16} className="mr-2" />
              {post.readTime}
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            {post.title}
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between gap-4 text-sm text-gray-400 border-t border-gray-800 pt-6">
            <span>By {post.author}</span>
            <span>Article #{post.id}</span>
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-navy-900/50 border border-gray-800 rounded-2xl p-8 md:p-12">
            <div className="aspect-[16/7] rounded-xl bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center mb-10">
              <div className="text-7xl">📘</div>
            </div>

            <article className="space-y-6 text-gray-300 text-lg leading-8">
              {articleSections.map((paragraph, index) => (
                <p key={`${post.id}-${index}`}>{paragraph}</p>
              ))}

              <div className="mt-10 p-6 rounded-xl bg-primary-500/10 border border-primary-500/20">
                <h2 className="text-2xl font-semibold text-white mb-3">
                  Key Takeaway
                </h2>
                <p>
                  Businesses that adopt AI with a clear strategy, strong workflows,
                  and measurable outcomes will be positioned to scale faster and
                  serve customers better.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 flex-col md:flex-row">
            <div>
              <p className="text-primary-400 font-medium mb-2">Continue Reading</p>
              <h2 className="text-3xl font-bold text-white">Explore more insights from our team</h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-primary-600 to-electric-violet text-white font-semibold hover:from-primary-700 hover:to-electric-violet transition-all duration-200"
            >
              View all posts
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Want Help Applying These Ideas?"
        description="We help teams turn AI strategy into practical automation systems that save time and drive growth."
        buttonText="Talk to Our Team"
        buttonLink="/contact"
      />
    </>
  );
}
