import React from 'react';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import { INITIAL_GUIDES } from '@/lib/data/catalog';

export const metadata = {
  title: 'Home Improvement Guides',
  description: 'Step-by-step home improvement guides for painting, flooring, plumbing, maintenance, and energy efficiency.',
};

export default function GuidesPage() {
  return (
    <div className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#F8F7F2] rounded-3xl p-6 sm:p-8 border border-[#DAD7CD]">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#243B2E] mb-2">
            Home Improvement Guides
          </h1>
          <p className="text-sm sm:text-base text-[#344E41] m-0">
            Clear step-by-step walkthroughs, checklists, and practical tips for every stage of home care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIAL_GUIDES.map((g) => (
            <div key={g.slug} className="lnw-card p-4 flex flex-col justify-between">
              <div>
                <div className="h-44 rounded-xl overflow-hidden mb-3 bg-[#DAD7CD]/40">
                  <img src={g.featuredImage} alt={g.featuredImageAlt} className="w-full h-full object-cover" />
                </div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#A3B18A]/35 text-[#344E41]">
                  {g.categoryName}
                </span>
                <h2 className="text-lg font-extrabold text-[#243B2E] mt-2 mb-1.5">{g.title}</h2>
                <p className="text-xs sm:text-sm text-[#344E41]/85 mb-3">{g.summary}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#DAD7CD]">
                <span className="text-xs text-[#344E41]/75 inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#588157]" /> {g.publishedAt}
                </span>
                <Link href={`/guides/${g.slug}`} className="text-xs font-bold text-[#588157] hover:underline no-underline inline-flex items-center gap-1">
                  <span>Read Guide</span> <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
