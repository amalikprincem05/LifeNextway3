import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ALL_TOOLS, PROBLEM_CATEGORIES } from '@/lib/data/catalog';

export const metadata = {
  title: 'All 12 Home Improvement Tools',
  description: 'Explore all 12 smart calculators, maintenance planners, estimators, and safety checklists on LifeNextWay.',
};

export default function ToolsDirectoryPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const selectedCategory = searchParams?.category || '';
  const filteredTools = selectedCategory
    ? ALL_TOOLS.filter((t) => t.category.toLowerCase().includes(selectedCategory.toLowerCase()))
    : ALL_TOOLS;

  return (
    <div className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#F8F7F2] rounded-3xl p-6 sm:p-8 border border-[#DAD7CD]">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#243B2E] mb-2">
            All 12 Smart Home Tools
          </h1>
          <p className="text-sm sm:text-base text-[#344E41] max-w-2xl mb-4">
            Practical calculators, maintenance checklists, budget planners, and inspection tools designed to help you plan, maintain, and improve your home.
          </p>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/tools"
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold no-underline ${
                !selectedCategory ? 'bg-[#588157] text-white' : 'bg-white text-[#344E41] border border-[#DAD7CD]'
              }`}
            >
              All Tools ({ALL_TOOLS.length})
            </Link>
            {PROBLEM_CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/tools?category=${encodeURIComponent(c.name)}`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold no-underline ${
                  selectedCategory.toLowerCase() === c.name.toLowerCase()
                    ? 'bg-[#588157] text-white'
                    : 'bg-white text-[#344E41] border border-[#DAD7CD]'
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <div key={tool.slug} className="lnw-card p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#3A5A40] mb-2">
                  <span>Tool #{String(tool.toolNumber).padStart(2, '0')}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#DAD7CD]/60">{tool.category}</span>
                </div>
                <h2 className="text-lg font-extrabold text-[#243B2E] mb-1.5">{tool.title}</h2>
                <p className="text-xs sm:text-sm text-[#344E41]/85 mb-4">{tool.shortDescription}</p>
              </div>
              <Link
                href={`/tools/${tool.slug}`}
                className="lnw-btn-primary px-4 py-2.5 text-xs inline-flex items-center justify-center gap-1.5 no-underline"
              >
                <span>{tool.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
