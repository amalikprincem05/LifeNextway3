import React from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { INITIAL_BLOG_POSTS } from '@/lib/data/catalog';

export const metadata = {
  title: 'Home Improvement Blog',
  description: 'Articles, maintenance advice, energy-saving tips, and DIY home repair insights from LifeNextWay.',
};

export default function BlogPage() {
  return (
    <div className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#F8F7F2] rounded-3xl p-6 sm:p-8 border border-[#DAD7CD]">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#243B2E] mb-2">
            LifeNextWay Blog
          </h1>
          <p className="text-sm sm:text-base text-[#344E41] m-0">
            Practical articles on maintaining your home, cutting energy costs, and planning smart improvements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIAL_BLOG_POSTS.map((post) => (
            <div key={post.slug} className="lnw-card p-4 flex flex-col justify-between">
              <div>
                <div className="h-44 rounded-xl overflow-hidden mb-3 bg-[#DAD7CD]/40">
                  <img src={post.thumbnailUrl} alt={post.thumbnailAlt} className="w-full h-full object-cover" />
                </div>
                <div className="flex items-center justify-between text-[11px] font-bold text-[#3A5A40]">
                  <span>{post.categoryName}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.readingTimeMinutes} min read
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-[#243B2E] mt-1.5 mb-1.5">{post.title}</h2>
                <p className="text-xs sm:text-sm text-[#344E41]/85 mb-3">{post.excerpt}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#DAD7CD]">
                <span className="text-xs text-[#344E41]/75 inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#588157]" /> {post.publishedAt}
                </span>
                <Link href={`/blog/${post.slug}`} className="text-xs font-bold text-[#588157] hover:underline no-underline inline-flex items-center gap-1">
                  <span>Read Article</span> <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
