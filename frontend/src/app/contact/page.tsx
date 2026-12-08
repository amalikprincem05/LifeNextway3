'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { submitContactApi } from '@/lib/api';

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!fullName.trim() || !email.trim() || !subject.trim() || message.trim().length < 10) {
      setFeedback({
        type: 'error',
        text: 'Please complete all fields and provide a message of at least 10 characters.',
      });
      return;
    }

    setLoading(true);
    const res = await submitContactApi({ fullName, email, subject, message, honeypot });
    setLoading(false);

    if (res.ok) {
      setFeedback({ type: 'success', text: res.message });
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } else {
      setFeedback({ type: 'error', text: res.message });
    }
  };

  return (
    <div className="bg-white py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#F8F7F2] rounded-3xl p-6 sm:p-8 border border-[#DAD7CD]">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#243B2E] mb-2">Contact Us</h1>
          <p className="text-sm sm:text-base text-[#344E41] m-0">
            Have a question about a calculator, step by step guide, or partnership? Send us a note below or reach out directly by email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 lnw-card p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="website_url"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <div>
                <label className="block text-xs font-bold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="form-control rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="form-control rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="How can we help?"
                  className="form-control rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="form-control rounded-xl"
                />
              </div>

              {feedback && (
                <div
                  className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
                    feedback.type === 'success'
                      ? 'bg-[#A3B18A]/30 text-[#243B2E]'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-[#588157] shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="lnw-btn-primary px-6 py-2.5 text-xs inline-flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{loading ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 lnw-card p-6 bg-[#F8F7F2] space-y-4">
            <h2 className="text-lg font-extrabold text-[#243B2E] m-0">Direct Information</h2>
            <p className="text-xs sm:text-sm text-[#344E41] m-0">
              We welcome feedback on our calculators, maintenance checklists, guides, and home improvement articles.
            </p>
            <div className="space-y-3 text-sm text-[#344E41]">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#588157] shrink-0" />
                <a href="mailto:lifenextway0@gmail.com" className="text-[#344E41] hover:text-[#588157] font-semibold no-underline break-all">
                  lifenextway0@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#588157] shrink-0" />
                <span>Typical response within 1 to 2 business days</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#588157] shrink-0" />
                <span>Worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
