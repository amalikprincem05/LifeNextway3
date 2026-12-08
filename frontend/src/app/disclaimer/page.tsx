import React from 'react';

export const metadata = {
  title: 'Disclaimer',
  description: 'General and safety disclaimer for LifeNextWay.',
};

export default function Page() {
  return (
    <div className="bg-white py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <h1 className="text-3xl font-extrabold text-[#243B2E]">Disclaimer</h1>
        <p className="text-sm sm:text-base text-[#344E41] leading-relaxed">Content and calculators on LifeNextWay provide educational and planning estimates only. Always follow safety instructions, local building codes, and manufacturer specifications, and contact emergency services or licensed professionals when safety or complex systems are involved.</p>
      </div>
    </div>
  );
}
