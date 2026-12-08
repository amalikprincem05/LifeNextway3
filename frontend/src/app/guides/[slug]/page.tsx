import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ShieldAlert, Wrench } from 'lucide-react';
import { INITIAL_GUIDES, ALL_TOOLS } from '@/lib/data/catalog';

export function generateStaticParams() {
  return INITIAL_GUIDES.filter(Boolean).map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = INITIAL_GUIDES.filter(Boolean).find((item) => item.slug === params.slug);
  if (!guide) return { title: 'Guide Not Found' };
  return {
    title: guide.title,
    description: guide.summary,
  };
}

export default function GuideDetailPage({ params }: { params: { slug: string } }) {
  const guide = INITIAL_GUIDES.filter(Boolean).find((item) => item.slug === params.slug);
  if (!guide) return notFound();

  const relatedTools = ALL_TOOLS.filter((t) => (guide.relatedToolSlugs || []).includes(t.slug));

  return (
    <div className="bg-white py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link href="/guides" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3A5A40] no-underline">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to All Guides
        </Link>

        <div className="space-y-2">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#A3B18A]/35 text-[#344E41]">
            {guide.categoryName} • {guide.difficulty} • {guide.estimatedTime}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#243B2E]">{guide.title}</h1>
          <p className="text-base text-[#344E41]">{guide.summary}</p>
        </div>

        <div className="h-72 rounded-2xl overflow-hidden border border-[#DAD7CD]">
          <img src={guide.featuredImage} alt={guide.featuredImageAlt} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#243B2E]">Step-by-Step Instructions</h2>
          {guide.steps.map((st) => (
            <div key={st.stepNumber} className="lnw-card p-5 space-y-1.5">
              <h3 className="text-base font-extrabold text-[#3A5A40] m-0">
                Step {st.stepNumber}: {st.title}
              </h3>
              <p className="text-sm text-[#344E41] m-0">{st.details}</p>
              {st.safetyNote && (
                <div className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-2.5 flex items-center gap-2 mt-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{st.safetyNote}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {relatedTools.length > 0 && (
          <div className="lnw-card p-5 bg-[#F8F7F2] space-y-3">
            <h2 className="text-base font-extrabold text-[#243B2E] flex items-center gap-2 m-0">
              <Wrench className="w-4 h-4 text-[#588157]" /> Helpful Planning Tools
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

        {guide.faqs && guide.faqs.length > 0 && (
          <div className="space-y-3 pt-2">
            <h2 className="text-xl font-extrabold text-[#243B2E]">Common Questions</h2>
            {guide.faqs.map((faq, idx) => (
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
