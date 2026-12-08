import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Facebook, Youtube, Share2, Linkedin, Bookmark } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-[#344E41] text-white pt-14 pb-8 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" size="md" />
            <p className="text-sm text-[#DAD7CD] leading-relaxed max-w-sm">
              Your complete home intelligence platform for a smarter, better and more beautiful home.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#588157] flex items-center justify-center text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#588157] flex items-center justify-center text-white transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <Link href="/search" aria-label="Explore" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#588157] flex items-center justify-center text-white transition-colors">
                <Share2 className="w-4 h-4" />
              </Link>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#588157] flex items-center justify-center text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <Link href="/guides" aria-label="Saved Guides" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#588157] flex items-center justify-center text-white transition-colors">
                <Bookmark className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#A3B18A]">Quick Links</h3>
            <ul className="list-none p-0 m-0 space-y-2 text-sm">
              <li><Link href="/" className="text-[#DAD7CD] hover:text-white no-underline">Home</Link></li>
              <li><Link href="/tools" className="text-[#DAD7CD] hover:text-white no-underline">Tools</Link></li>
              <li><Link href="/guides" className="text-[#DAD7CD] hover:text-white no-underline">Guides</Link></li>
              <li><Link href="/blog" className="text-[#DAD7CD] hover:text-white no-underline">Blog</Link></li>
              <li><Link href="/about" className="text-[#DAD7CD] hover:text-white no-underline">About</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#A3B18A]">Resources</h3>
            <ul className="list-none p-0 m-0 space-y-2 text-sm">
              <li><Link href="/faq" className="text-[#DAD7CD] hover:text-white no-underline">FAQ</Link></li>
              <li><Link href="/contact" className="text-[#DAD7CD] hover:text-white no-underline">Help</Link></li>
              <li><Link href="/privacy-policy" className="text-[#DAD7CD] hover:text-white no-underline">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="text-[#DAD7CD] hover:text-white no-underline">Terms &amp; Conditions</Link></li>
              <li><Link href="/disclaimer" className="text-[#DAD7CD] hover:text-white no-underline">Disclaimer</Link></li>
              <li><Link href="/affiliate-disclosure" className="text-[#DAD7CD] hover:text-white no-underline">Affiliate Disclosure</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#A3B18A]">Contact Us</h3>
            <div className="space-y-2.5 text-sm text-[#DAD7CD]">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#A3B18A] shrink-0" />
                <a href="mailto:lifenextway0@gmail.com" className="text-[#DAD7CD] hover:text-white no-underline break-all">
                  lifenextway0@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#A3B18A] shrink-0" />
                <span>Worldwide</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DAD7CD]">
          <div>© {new Date().getFullYear()} LifeNextWay. All rights reserved.</div>
          <div>
            Developed by{' '}
            <a
              href="https://cyberevotechsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold hover:text-[#A3B18A] underline underline-offset-2"
            >
              CyberEvoTech Solution
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
