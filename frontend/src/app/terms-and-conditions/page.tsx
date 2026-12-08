import React from 'react';

export const metadata = {
  title: 'Terms and Conditions',
  description: 'Terms of use for LifeNextWay.',
};

export default function Page() {
  return (
    <div className="bg-white py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <h1 className="text-3xl font-extrabold text-[#243B2E]">Terms and Conditions</h1>
        <p className="text-sm sm:text-base text-[#344E41] leading-relaxed">By using LifeNextWay, you agree to use our calculators, checklists, guides, and articles for lawful informational and planning purposes. Calculations and guides are provided as-is without warranties of fitness for a particular structural or commercial outcome.</p>
      </div>
    </div>
  );
}
