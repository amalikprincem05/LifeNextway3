import React from 'react';

export const metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about LifeNextWay calculators, maintenance schedules, guides, and disclaimers.',
};

const FAQS = [
  {
    q: 'Are the 12 home improvement calculators free to use?',
    a: 'Yes. Every calculator, planner, and checklist on LifeNextWay is available to help you plan and organize home projects.',
  },
  {
    q: 'How accurate are material and cost estimates?',
    a: 'Estimates use standard mathematical formulas and your inputs, including optional wastage or contingency buffers. Always verify exact measurements, local rates, and manufacturer guidance.',
  },
  {
    q: 'Does LifeNextWay replace licensed inspectors, plumbers, or electricians?',
    a: 'No. Educational guidance and checklists support planning and awareness, but high-risk electrical, gas, structural, or emergency situations require qualified professionals or emergency services.',
  },
  {
    q: 'How do affiliate links work on LifeNextWay?',
    a: 'Some product recommendations include affiliate links. If you purchase through a partner link, LifeNextWay may earn a commission at no extra cost to you.',
  },
];

export default function FaqPage() {
  return (
    <div className="bg-white py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#243B2E]">Frequently Asked Questions</h1>
        <div className="space-y-4">
          {FAQS.map((item) => (
            <div key={item.q} className="lnw-card p-5">
              <h2 className="text-base font-extrabold text-[#243B2E] mb-1.5">{item.q}</h2>
              <p className="text-sm text-[#344E41] m-0 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
