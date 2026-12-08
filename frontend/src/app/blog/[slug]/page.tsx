import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, Calendar, Clock, Wrench } from 'lucide-react';
import { INITIAL_BLOG_POSTS, ALL_TOOLS } from '@/lib/data/catalog';

export function generateStaticParams() {
  return INITIAL_BLOG_POSTS.filter(Boolean).map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = INITIAL_BLOG_POSTS.filter(Boolean).find((item) => item.slug === params.slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  const post = INITIAL_BLOG_POSTS.filter(Boolean).find((item) => item.slug === params.slug);
  if (!post) return notFound();

  const paragraphs = post.content.split('\n\n');
  const relatedTools = ALL_TOOLS.filter((t) => (post.relatedToolSlugs || []).includes(t.slug));

  return (
    <div className="bg-white py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3A5A40] no-underline">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
        </Link>

        <div className="space-y-2">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#A3B18A]/35 text-[#344E41]">
            {post.categoryName}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#243B2E]">{post.title}</h1>
          <div className="flex items-center gap-4 text-xs text-[#344E41]/75 font-semibold">
            <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.publishedAt}</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readingTimeMinutes} min read</span>
          </div>
        </div>

        <div className="h-72 rounded-2xl overflow-hidden border border-[#DAD7CD]">
          <img src={post.thumbnailUrl} alt={post.thumbnailAlt} className="w-full h-full object-cover" />
        </div>

        <article className="space-y-4 text-sm sm:text-base text-[#344E41] leading-relaxed">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>

        {relatedTools.length > 0 && (
          <div className="lnw-card p-5 bg-[#F8F7F2] space-y-3">
            <h2 className="text-base font-extrabold text-[#243B2E] flex items-center gap-2 m-0">
              <Wrench className="w-4 h-4 text-[#588157]" /> Related Interactive Calculators
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {relatedTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="p-3 rounded-xl bg-white border border-[#DAD7CD] hover:border-[#588157] no-underline block"
                >
                  <div className="text-xs font-extrabold text-[#3A5A40]">{tool.title}</div>
                  <div className="text-[11px] text-[#344E41]/80 mt-0.5 line-clamp-1">{tool.shortDescription}</div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {post.faqs && post.faqs.length > 0 && (
          <div className="space-y-3 pt-2">
            <h2 className="text-xl font-extrabold text-[#243B2E]">Frequently Asked Questions</h2>
            {post.faqs.map((faq, idx) => (
              <div key={idx} className="lnw-card p-4 space-y-1">
                <h3 className="text-sm font-extrabold text-[#3A5A40] m-0">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-[#344E41] m-0">{faq.answer}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
