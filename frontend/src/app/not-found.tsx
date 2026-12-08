import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-white py-20 px-4 text-center">
      <div className="max-w-lg mx-auto space-y-4">
        <div className="text-5xl font-extrabold text-[#3A5A40]">404</div>
        <h1 className="text-2xl font-extrabold text-[#243B2E] m-0">Page Not Found</h1>
        <p className="text-sm text-[#344E41] m-0">
          The page you are looking for isn’t here. Return to the LifeNextWay homepage or explore our 12 home improvement tools.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link href="/" className="lnw-btn-primary px-6 py-2.5 text-xs inline-flex items-center gap-1.5 no-underline">
            <span>Go Home</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link href="/tools" className="lnw-btn-outline px-5 py-2.5 text-xs inline-flex items-center gap-1.5 no-underline">
            <span>Browse Tools</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
