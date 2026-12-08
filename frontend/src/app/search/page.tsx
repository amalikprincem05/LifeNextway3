import React from 'react';
import Link from 'next/link';
import { ALL_TOOLS, INITIAL_GUIDES, INITIAL_BLOG_POSTS, INITIAL_PRODUCTS } from '@/lib/data/catalog';

export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams?.q || '').trim().toLowerCase();

  const tools = q
    ? ALL_TOOLS.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      )
    : ALL_TOOLS.slice(0, 6);

  const guides = q
    ? INITIAL_GUIDES.filter(
        (g) => g.title.toLowerCase().includes(q) || g.summary.toLowerCase().includes(q)
      )
    : INITIAL_GUIDES;

  const posts = q
    ? INITIAL_BLOG_POSTS.filter(
        (p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)
      )
    : INITIAL_BLOG_POSTS;

  const products = q
    ? INITIAL_PRODUCTS.filter(
        (pr) => pr.name.toLowerCase().includes(q) || pr.description.toLowerCase().includes(q)
      )
    : INITIAL_PRODUCTS;

  return (
    <div className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#F8F7F2] rounded-3xl p-6 border border-[#DAD7CD]">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#243B2E] m-0">
            Search Results {q ? `for “${searchParams.q}”` : ''}
          </h1>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-[#243B2E]">Tools ({tools.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.map((t) => (
              <Link key={t.slug} href={`/tools/${t.slug}`} className="lnw-card p-4 no-underline text-[#243B2E]">
                <div className="text-sm font-bold">{t.title}</div>
                <div className="text-xs text-[#344E41]/80 mt-1">{t.shortDescription}</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-[#243B2E]">Guides ({guides.length}) &amp; Articles ({posts.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {guides.map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className="lnw-card p-4 no-underline text-[#243B2E]">
                <span className="text-[11px] font-bold text-[#588157]">Guide</span>
                <div className="text-sm font-bold">{g.title}</div>
                <div className="text-xs text-[#344E41]/80 mt-1">{g.summary}</div>
              </Link>
            ))}
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="lnw-card p-4 no-underline text-[#243B2E]">
                <span className="text-[11px] font-bold text-[#588157]">Blog</span>
                <div className="text-sm font-bold">{p.title}</div>
                <div className="text-xs text-[#344E41]/80 mt-1">{p.excerpt}</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-[#243B2E]">Recommended Products ({products.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {products.map((pr) => (
              <div key={pr.slug} className="lnw-card p-4">
                <div className="text-sm font-bold text-[#243B2E]">{pr.name}</div>
                <div className="text-xs font-extrabold text-[#588157] mt-1">${pr.price.toFixed(2)}</div>
                <div className="text-xs text-[#344E41]/80 mt-1">{pr.description}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
