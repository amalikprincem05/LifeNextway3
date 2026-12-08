import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, ShieldCheck, Calculator, Compass, Leaf } from 'lucide-react';

export const metadata = {
  title: 'About LifeNextWay',
  description: 'Learn about LifeNextWay, our home intelligence tools, editorial standards, and mission to help homeowners plan, maintain, and improve their homes.',
};

export default function AboutPage() {
  return (
    <div className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8F7F2] rounded-3xl p-6 sm:p-10 border border-[#DAD7CD]">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#588157]">
              Plan • Maintain • Improve
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#243B2E] m-0">
              About LifeNextWay
            </h1>
            <p className="text-sm sm:text-base text-[#344E41] leading-relaxed m-0">
              LifeNextWay is a comprehensive home improvement and residential intelligence platform created to replace guesswork with clear, actionable planning. Whether you are scheduling seasonal preventive maintenance, calculating exact paint and flooring quantities, sizing an HVAC system, or evaluating whether to repair or replace an aging appliance, we bring practical engineering formulas and step by step guidance into one calm, accessible workspace.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/tools" className="lnw-btn-primary px-6 py-2.5 text-xs inline-flex items-center gap-1.5 no-underline">
                <span>Explore Our 12 Tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/guides" className="lnw-btn-outline px-6 py-2.5 text-xs inline-flex items-center gap-1.5 no-underline">
                <span>Browse Step by Step Guides</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-[#DAD7CD] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
                alt="Modern family home exterior with landscaped garden"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2 rounded-xl bg-[#132018]/85 backdrop-blur text-white text-xs font-semibold flex items-center justify-between">
                <span>Smart Residential Planning</span>
                <span className="text-[#A3B18A]">12 Tools • 21 Guides</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="lnw-card p-6">
            <h2 className="text-lg font-extrabold text-[#243B2E] mb-2">Our Mission</h2>
            <p className="text-xs sm:text-sm text-[#344E41] leading-relaxed m-0">
              Empower everyday homeowners, renters, and property stewards with transparent calculators, preventive checklists, and clear repair guides so small issues get solved early and major renovations stay on budget.
            </p>
          </div>
          <div className="lnw-card p-6">
            <h2 className="text-lg font-extrabold text-[#243B2E] mb-2">Our Vision</h2>
            <p className="text-xs sm:text-sm text-[#344E41] leading-relaxed m-0">
              Build a trusted global home intelligence resource that extends the lifespan of residential systems, lowers household energy and water waste, and turns homeownership into a confident, stress free experience.
            </p>
          </div>
          <div className="lnw-card p-6">
            <h2 className="text-lg font-extrabold text-[#243B2E] mb-2">Our Commitment</h2>
            <p className="text-xs sm:text-sm text-[#344E41] leading-relaxed m-0">
              Deliver honest, plain language guidance with clear safety callouts, realistic cost ranges, and zero unnecessary jargon while keeping every core calculator fast, private, and free to use.
            </p>
          </div>
        </div>

        <div className="lnw-card p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#588157]">Our Story &amp; Approach</span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#243B2E] m-0">
              Why We Built a Unified Home Intelligence Platform
            </h2>
          </div>
          <p className="text-sm text-[#344E41] leading-relaxed m-0">
            Most homeowners only discover how their home systems work when something breaks unexpectedly: a water heater leaks on a weekend, an oversized air conditioner leaves upstairs bedrooms humid, or a remodeling quote arrives with unfamiliar material allowances. Searching online often yields conflicting advice scattered across dozens of forums and sales pages.
          </p>
          <p className="text-sm text-[#344E41] leading-relaxed m-0">
            LifeNextWay brings those answers together in one structured ecosystem. Every interactive tool on our platform is paired with plain English explanations, industry standard waste and contingency buffers, and practical guides that tell you both how to complete safe DIY tasks and when to call a licensed plumber, electrician, or HVAC specialist.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="lnw-card p-5 space-y-2">
            <Calculator className="w-6 h-6 text-[#588157]" />
            <h3 className="text-base font-extrabold text-[#243B2E] m-0">Precision Estimators</h3>
            <p className="text-xs text-[#344E41] leading-relaxed m-0">
              Contractor grade formulas for paint, tile, roofing, BTU sizing, solar payback, and room remodeling budgets.
            </p>
          </div>
          <div className="lnw-card p-5 space-y-2">
            <Compass className="w-6 h-6 text-[#588157]" />
            <h3 className="text-base font-extrabold text-[#243B2E] m-0">Interactive Planning</h3>
            <p className="text-xs text-[#344E41] leading-relaxed m-0">
              Visualize room dimensions, material quantities, and renovation budgets before purchasing supplies.
            </p>
          </div>
          <div className="lnw-card p-5 space-y-2">
            <ShieldCheck className="w-6 h-6 text-[#588157]" />
            <h3 className="text-base font-extrabold text-[#243B2E] m-0">Safety First Guidance</h3>
            <p className="text-xs text-[#344E41] leading-relaxed m-0">
              Every DIY guide highlights electrical, gas, ladder, and water shutoff precautions clearly at each step.
            </p>
          </div>
          <div className="lnw-card p-5 space-y-2">
            <Leaf className="w-6 h-6 text-[#588157]" />
            <h3 className="text-base font-extrabold text-[#243B2E] m-0">Sustainable Efficiency</h3>
            <p className="text-xs text-[#344E41] leading-relaxed m-0">
              Practical air sealing, appliance efficiency, and preventive maintenance habits that cut utility bills year after year.
            </p>
          </div>
        </div>

        <div className="lnw-card p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-[#243B2E] mb-4">How We Help Homeowners Every Day</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-[#344E41]">
            {[
              '12 specialized interactive calculators and checklists for maintenance, materials, energy, solar, and emergency readiness.',
              '21 detailed step by step DIY maintenance and repair guides with tools needed, safety notes, and clear timelines.',
              '18 in depth editorial articles covering seasonal upkeep, remodeling budgets, HVAC sizing, roofing, and resale ROI.',
              'Side by side comparison helpers for repair vs replacement decisions and contractor quote verification.',
              'Printable maintenance checklists and estimator summaries you can save for personal property records.',
              'Direct support and feedback channel at lifenextway0@gmail.com for tool suggestions and home care questions.',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#588157] shrink-0 mt-1" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
