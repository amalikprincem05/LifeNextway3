'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Play,
  Home,
  BookOpen,
  ShieldCheck,
  ThumbsUp,
  PaintRoller,
  Layers,
  Wrench,
  Leaf,
  Droplets,
  CheckCircle2,
  Calendar,
  ShoppingCart,
  X,
} from 'lucide-react';
import { GuideItem, BlogPostItem, AffiliateProductItem } from '@/lib/types';
import { ALL_TOOLS, PROBLEM_CATEGORIES } from '@/lib/data/catalog';
import ProductCard from '../tools/ProductCard';
import NewsletterBanner from './NewsletterBanner';

const HERO_SLIDES = [
  {
    title: 'Smarter Home,\nBetter Life',
    subtitle: 'Plan, maintain and improve your home with our intelligent tools and expert guides.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
    alt: 'Modern two-story home exterior with warm lighting and lush garden',
  },
  {
    title: 'Maintain Your Home\nwith Confidence',
    subtitle: 'Stay ahead of seasonal upkeep, plumbing checks, and preventive home care.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    alt: 'Well-maintained family home exterior',
  },
  {
    title: 'Plan Your Renovation\nthe Smart Way',
    subtitle: 'Estimate paint, flooring, and repair budgets accurately before starting work.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
    alt: 'Bright modern renovated interior living space',
  },
  {
    title: 'Save Time,\nMoney & Energy',
    subtitle: 'Track energy and water costs, compare quotes, and make informed decisions.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80',
    alt: 'Warm energy-efficient home interior',
  },
];

const FEATURED_TOOL_ART = [
  {
    slug: 'home-maintenance-schedule-generator',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=400&q=80',
    alt: 'Maintenance calendar and schedule planning',
  },
  {
    slug: 'paint-quantity-calculator',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80',
    alt: 'Paint can and brush illustration',
  },
  {
    slug: 'flooring-material-calculator',
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=400&q=80',
    alt: 'Stacked wood flooring planks',
  },
  {
    slug: 'home-repair-cost-breakdown-planner',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
    alt: 'Home budget and repair planning',
  },
];

function CategoryIcon({ name }: { name: string }) {
  switch (name) {
    case 'Home':
      return <Home className="w-7 h-7 text-[#3A5A40]" />;
    case 'PaintRoller':
      return <PaintRoller className="w-7 h-7 text-[#3A5A40]" />;
    case 'Layers':
      return <Layers className="w-7 h-7 text-[#3A5A40]" />;
    case 'Wrench':
      return <Wrench className="w-7 h-7 text-[#3A5A40]" />;
    case 'Leaf':
      return <Leaf className="w-7 h-7 text-[#588157]" />;
    case 'Droplets':
      return <Droplets className="w-7 h-7 text-[#3A5A40]" />;
    default:
      return <ShieldCheck className="w-7 h-7 text-[#3A5A40]" />;
  }
}

export default function HomePageClient({
  guides,
  posts,
  products,
}: {
  guides: GuideItem[];
  posts: BlogPostItem[];
  products: AffiliateProductItem[];
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [productOffset, setProductOffset] = useState(0);

  const featuredTools = ALL_TOOLS.slice(0, 4);
  const currentSlide = HERO_SLIDES[slideIdx];

  const prevSlide = () => setSlideIdx((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  const visibleProducts =
    products.length <= 5
      ? products
      : Array.from({ length: 5 }).map((_, i) => products[(productOffset + i) % products.length]);

  return (
    <div>
      <section className="relative w-full h-[460px] sm:h-[520px] lg:h-[560px] overflow-hidden bg-[#344E41]">
        <img
          src={currentSlide.image}
          alt={currentSlide.alt}
          className="w-full h-full object-cover object-center transition-all duration-500"
        />
        <div
          className="absolute inset-0 lnw-hero-overlay"
        />

        <div className="absolute inset-0 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex items-center">
          <motion.div
            key={slideIdx}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#243B2E] leading-[1.08] tracking-tight whitespace-pre-line mb-4">
              {currentSlide.title}
            </h1>
            <p className="text-base sm:text-lg text-[#344E41] font-medium leading-relaxed mb-6">
              {currentSlide.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/tools"
                className="lnw-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2 no-underline shadow-md"
              >
                <span>Explore Our Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="lnw-btn-outline px-5 py-3 text-sm inline-flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <span className="w-5 h-5 rounded-full bg-[#3A5A40] text-white inline-flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-white" />
                </span>
                <span>Watch Video</span>
              </button>
            </div>
          </motion.div>
        </div>

        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#344E41] flex items-center justify-center shadow border-0 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#344E41] flex items-center justify-center shadow border-0 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all border-0 cursor-pointer ${
                idx === slideIdx ? 'w-6 bg-[#3A5A40]' : 'w-2.5 bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      <section className="bg-[#F4F3EE] border-y border-[#DAD7CD] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y lg:divide-y-0 lg:divide-x divide-[#DAD7CD]">
          <div className="flex items-center gap-3 px-2 py-1">
            <Home className="w-6 h-6 text-[#588157] shrink-0" />
            <div className="text-xs sm:text-sm font-bold text-[#243B2E] leading-snug">
              12 Powerful
              <br />
              Home Tools
            </div>
          </div>
          <div className="flex items-center gap-3 px-2 lg:px-6 py-1">
            <BookOpen className="w-6 h-6 text-[#588157] shrink-0" />
            <div className="text-xs sm:text-sm font-bold text-[#243B2E] leading-snug">
              Expert Guides
              <br />
              &amp; Helpful Tips
            </div>
          </div>
          <div className="flex items-center gap-3 px-2 lg:px-6 py-1">
            <ShieldCheck className="w-6 h-6 text-[#588157] shrink-0" />
            <div className="text-xs sm:text-sm font-bold text-[#243B2E] leading-snug">
              Smart Cost
              <br />
              Calculations
            </div>
          </div>
          <div className="flex items-center gap-3 px-2 lg:px-6 py-1">
            <ThumbsUp className="w-6 h-6 text-[#588157] shrink-0" />
            <div className="text-xs sm:text-sm font-bold text-[#243B2E] leading-snug">
              Better Home
              <br />
              Management
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#A3B18A]" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#243B2E] m-0">
                Featured Smart Tools
              </h2>
              <span className="h-[1px] w-10 bg-[#A3B18A]" />
            </div>
            <p className="text-sm text-[#344E41]/80 mt-1.5">
              Solve common home problems with our easy-to-use calculators
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredTools.map((tool, i) => {
              const art = FEATURED_TOOL_ART[i] || FEATURED_TOOL_ART[0];
              return (
                <div
                  key={tool.slug}
                  className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-5 text-center flex flex-col justify-between hover:border-[#588157] hover:shadow-md transition-all"
                >
                  <div>
                    <div className="w-24 h-24 mx-auto mb-3 rounded-2xl overflow-hidden bg-white shadow-sm border border-[#DAD7CD]">
                      <img
                        src={art.image}
                        alt={art.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-base font-extrabold text-[#243B2E] mb-1.5 leading-snug">
                      {tool.title}
                    </h3>
                    <p className="text-xs text-[#344E41]/80 mb-4 leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>

                  <Link
                    href={`/tools/${tool.slug}`}
                    className="lnw-btn-primary py-2 px-4 text-xs inline-flex items-center justify-center gap-1.5 no-underline mx-auto"
                  >
                    <span>{tool.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="py-12 relative overflow-hidden lnw-categories-bg"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex flex-col sm:flex-row items-center justify-center mb-8">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#243B2E] m-0">
                Home Problem-Solving Categories
              </h2>
              <p className="text-sm text-[#344E41]/80 mt-1">
                Find solutions for every home improvement need
              </p>
            </div>
            <Link
              href="/tools"
              className="sm:absolute sm:right-0 mt-3 sm:mt-0 px-4 py-1.5 rounded-full bg-white border border-[#3A5A40]/25 text-xs font-bold text-[#344E41] hover:bg-[#3A5A40] hover:text-white transition-colors inline-flex items-center gap-1 no-underline"
            >
              <span>Browse All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
            {PROBLEM_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/tools?category=${encodeURIComponent(cat.name)}`}
                className="bg-white rounded-2xl p-4 text-center border border-[#3A5A40]/12 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col items-center justify-center gap-2.5 no-underline"
              >
                <div className="w-12 h-12 rounded-xl bg-[#DAD7CD]/45 flex items-center justify-center">
                  <CategoryIcon name={cat.icon} />
                </div>
                <span className="text-xs font-bold text-[#243B2E] leading-tight">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#F6F5F0] border border-[#DAD7CD] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-4 h-64 lg:h-full min-h-[260px]">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
                alt="Modern residential house exterior"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#243B2E] mb-4">
                Why Choose LifeNextWay?
              </h2>
              <ul className="list-none p-0 m-0 space-y-2.5 text-sm font-semibold text-[#344E41]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#588157] shrink-0" />
                  <span>Easy-to-use free tools for every homeowner</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#588157] shrink-0" />
                  <span>Expert guides and practical tips</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#588157] shrink-0" />
                  <span>Save time and reduce costs</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#588157] shrink-0" />
                  <span>Trusted by homeowners worldwide</span>
                </li>
              </ul>
              <div className="mt-5">
                <Link
                  href="/about"
                  className="lnw-btn-primary px-5 py-2.5 text-xs inline-flex items-center gap-1.5 no-underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3 p-6 flex items-center justify-center">
              <div className="relative w-44 h-44 rounded-2xl bg-gradient-to-br from-[#A3B18A]/30 to-[#588157]/20 flex flex-col items-center justify-center p-4 text-center border border-[#588157]/25">
                <ShieldCheck className="w-12 h-12 text-[#3A5A40] mb-2" />
                <span className="text-xs font-extrabold text-[#243B2E]">Protected &amp; Smart Home Planning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#243B2E] flex items-center gap-2 m-0">
                <BookOpen className="w-5 h-5 text-[#588157]" />
                <span>Latest Home Improvement Guides</span>
              </h2>
              <Link href="/guides" className="text-xs font-bold text-[#3A5A40] hover:text-[#588157] no-underline inline-flex items-center gap-1">
                <span>View All Guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {guides.slice(0, 3).map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="lnw-card p-3 flex flex-col justify-between no-underline"
                >
                  <div>
                    <div className="h-24 w-full rounded-xl overflow-hidden mb-2.5 bg-[#DAD7CD]/40">
                      <img
                        src={guide.featuredImage}
                        alt={guide.featuredImageAlt || guide.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xs font-bold text-[#243B2E] leading-snug line-clamp-2 mb-2">
                      {guide.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#344E41]/70 font-medium">
                    <Calendar className="w-3 h-3 text-[#588157]" />
                    <span>{guide.publishedAt}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#243B2E] flex items-center gap-2 m-0">
                <Wrench className="w-5 h-5 text-[#588157]" />
                <span>Latest Blog Articles</span>
              </h2>
              <Link href="/blog" className="text-xs font-bold text-[#3A5A40] hover:text-[#588157] no-underline inline-flex items-center gap-1">
                <span>View All Blogs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {posts.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="lnw-card p-3 flex flex-col justify-between no-underline"
                >
                  <div>
                    <div className="h-24 w-full rounded-xl overflow-hidden mb-2.5 bg-[#DAD7CD]/40">
                      <img
                        src={post.thumbnailUrl}
                        alt={post.thumbnailAlt || post.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xs font-bold text-[#243B2E] leading-snug line-clamp-2 mb-2">
                      {post.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#344E41]/70 font-medium">
                    <Calendar className="w-3 h-3 text-[#588157]" />
                    <span>{post.publishedAt}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#F8F7F2] border-t border-[#DAD7CD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#243B2E] inline-flex items-center gap-2 m-0">
              <ShoppingCart className="w-5 h-5 text-[#3A5A40]" />
              <span>Recommended Products</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#344E41]/80 mt-1">
              Top-rated home improvement products
            </p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {visibleProducts.map((prod) => (
                <ProductCard key={prod.slug} product={prod} sourcePage="/" />
              ))}
            </div>

            {products.length > 5 && (
              <>
                <button
                  type="button"
                  onClick={() => setProductOffset((p) => (p - 1 + products.length) % products.length)}
                  aria-label="Previous products"
                  className="hidden lg:flex absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-[#3A5A40]/20 text-[#344E41] items-center justify-center shadow cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setProductOffset((p) => (p + 1) % products.length)}
                  aria-label="Next products"
                  className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-[#3A5A40]/20 text-[#344E41] items-center justify-center shadow cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      <NewsletterBanner />

      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#18281E] text-[#243B2E] dark:text-[#E8EDE9] rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#DAD7CD] dark:border-[#A3B18A]/30">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-extrabold text-[#243B2E] m-0">
                LifeNextWay Platform Overview
              </h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#344E41] hover:bg-[#DAD7CD]/50 bg-transparent border-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#344E41] leading-relaxed mb-4">
              Explore all 12 home intelligence calculators and planning tools—from paint and flooring estimators to maintenance schedules, cost breakdowns, and emergency safety checklists.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="lnw-btn-outline px-4 py-2 text-xs cursor-pointer"
              >
                Close
              </button>
              <Link
                href="/tools"
                onClick={() => setVideoModalOpen(false)}
                className="lnw-btn-primary px-5 py-2 text-xs no-underline inline-flex items-center gap-1"
              >
                <span>Browse All 12 Tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
