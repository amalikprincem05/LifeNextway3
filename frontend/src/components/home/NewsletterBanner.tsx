'use client';

import React, { useState } from 'react';
import { Mail, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { subscribeNewsletterApi } from '@/lib/api';

export default function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (!privacyConsent) {
      setStatus({ type: 'error', text: 'Please confirm privacy consent to subscribe.' });
      return;
    }

    setSubmitting(true);
    const res = await subscribeNewsletterApi(trimmed, privacyConsent, 'homepage');
    setSubmitting(false);

    if (res.ok) {
      setStatus({ type: 'success', text: res.message });
      setEmail('');
    } else {
      setStatus({ type: 'error', text: res.message });
    }
  };

  return (
    <section className="py-10 bg-white no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-3xl p-6 sm:p-8 lg:p-10 text-white relative overflow-hidden shadow-lg"
          style={{
            background:
              'linear-gradient(90deg, rgba(52,78,65,0.96) 0%, rgba(58,90,64,0.92) 55%, rgba(88,129,87,0.85) 100%), url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80") center/cover no-repeat',
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 max-w-xl">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-[#A3B18A]" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-1">
                  Subscribe to Our Newsletter
                </h2>
                <p className="text-sm text-[#DAD7CD] m-0">
                  Get the latest home improvement tips, tools and offers.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                className="px-4 py-3 rounded-full bg-white text-[#344E41] text-sm min-w-[240px] sm:min-w-[280px] focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="lnw-btn-primary px-6 py-3 text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>{submitting ? 'Subscribing...' : 'Subscribe'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#DAD7CD]">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={privacyConsent}
                onChange={(e) => setPrivacyConsent(e.target.checked)}
                className="rounded accent-[#588157]"
              />
              <span>I agree to receive home improvement updates per the Privacy Policy.</span>
            </label>

            {status && (
              <div
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  status.type === 'success' ? 'text-[#A3B18A]' : 'text-amber-200'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{status.text}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
