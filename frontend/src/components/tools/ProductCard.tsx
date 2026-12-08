'use client';

import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { AffiliateProductItem } from '@/lib/types';
import { trackAffiliateClickApi } from '@/lib/api';

export default function ProductCard({
  product,
  sourcePage = '/',
}: {
  product: AffiliateProductItem;
  sourcePage?: string;
}) {
  const handleVisit = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (product._id) {
      e.preventDefault();
      const res = await trackAffiliateClickApi(product._id, sourcePage);
      const targetUrl = res?.redirectUrl || product.affiliateUrl;
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="lnw-card p-4 flex flex-col justify-between h-full">
      <div>
        <div className="h-32 w-full rounded-xl bg-[#DAD7CD]/40 overflow-hidden mb-3 flex items-center justify-center">
          <img
            src={product.imageUrl}
            alt={product.imageAlt || product.name}
            loading="lazy"
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/logo.png'; }}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-sm font-bold text-[#344E41] mb-1 line-clamp-1">{product.name}</h3>
        <div className="text-sm font-extrabold text-[#3A5A40] mb-1">
          ${product.price.toFixed(2)}
        </div>
        <div className="flex items-center gap-1 text-xs text-amber-500 mb-3">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className={`w-3.5 h-3.5 ${
                idx < Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-[#344E41]/75 font-semibold ml-1">({product.rating.toFixed(1)})</span>
        </div>
      </div>

      <a
        href={product.affiliateUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        onClick={handleVisit}
        className="lnw-btn-primary w-full py-2 px-3 text-xs inline-flex items-center justify-center gap-1 no-underline"
      >
        <span>View Product</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}

