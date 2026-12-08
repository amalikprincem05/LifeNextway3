'use client';

import React from 'react';
import Link from 'next/link';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export default function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const isDarkBg = variant === 'dark';

  const dimensions =
    size === 'sm'
      ? { boxClass: 'h-9 w-10', titleClass: 'text-lg', tagClass: 'text-[10px]' }
      : size === 'lg'
      ? { boxClass: 'h-13 w-15', titleClass: 'text-2xl', tagClass: 'text-xs' }
      : { boxClass: 'h-11 w-12', titleClass: 'text-xl', tagClass: 'text-[11px]' };

  return (
    <Link href="/" className="inline-flex items-center gap-2.5 no-underline group select-none">
      <div
        className={`${dimensions.boxClass} rounded-xl overflow-hidden border border-[#588157]/40 bg-[#112C14] shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-105`}
      >
        <img
          src="/images/logo.png"
          alt="LifeNextWay Logo"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="leading-none">
        <div className={`font-extrabold tracking-tight ${dimensions.titleClass}`}>
          <span className={isDarkBg ? 'text-white' : 'text-[#344E41] dark:text-white'}>Life</span>
          <span className={isDarkBg ? 'text-[#A3B18A]' : 'text-[#588157]'}>NextWay</span>
        </div>
        <div
          className={`font-semibold tracking-wider mt-0.5 ${dimensions.tagClass} ${
            isDarkBg ? 'text-[#DAD7CD]' : 'text-[#3A5A40] dark:text-[#A3B18A]'
          }`}
        >
          Plan • Maintain • Improve
        </div>
      </div>
    </Link>
  );
}
