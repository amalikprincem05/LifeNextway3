import React from 'react';

export const metadata = {
  title: 'Affiliate Disclosure',
  description: 'Affiliate link and partner disclosure for LifeNextWay.',
};

export default function Page() {
  return (
    <div className="bg-white py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <h1 className="text-3xl font-extrabold text-[#243B2E]">Affiliate Disclosure</h1>
        <p className="text-sm sm:text-base text-[#344E41] leading-relaxed">LifeNextWay participates in affiliate relationships with selected home improvement and tool merchants. Clicking certain product links or completing purchases on external merchant sites may earn LifeNextWay a commission at no additional cost to you.</p>
      </div>
    </div>
  );
}
