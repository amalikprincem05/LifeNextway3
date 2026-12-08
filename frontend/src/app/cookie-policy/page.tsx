import React from 'react';

export const metadata = {
  title: 'Cookie Policy',
  description: 'Cookie usage information for LifeNextWay.',
};

export default function Page() {
  return (
    <div className="bg-white py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <h1 className="text-3xl font-extrabold text-[#243B2E]">Cookie Policy</h1>
        <p className="text-sm sm:text-base text-[#344E41] leading-relaxed">LifeNextWay may use essential browser storage and optional analytics or advertising cookies (when configured) to improve site performance, remember preferences, and understand aggregate traffic.</p>
      </div>
    </div>
  );
}
