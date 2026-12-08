'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, Search, Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { ALL_TOOLS } from '@/lib/data/catalog';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
    setMobileOpen(false);
  };

  const navLinkClass = (href: string) =>
    `text-sm font-semibold transition-colors no-underline ${
      pathname === href
        ? 'text-[#588157] underline underline-offset-4'
        : 'text-[#344E41] dark:text-[#E6ECE7] hover:text-[#588157]'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#132018]/95 backdrop-blur border-b border-[#DAD7CD] dark:border-[#3A5A40]/40 shadow-sm no-print transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        <BrandLogo variant="light" size="md" />

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          <Link href="/" className={navLinkClass('/')}>
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setToolsOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 text-sm font-semibold bg-transparent border-0 cursor-pointer ${
                pathname.startsWith('/tools')
                  ? 'text-[#588157]'
                  : 'text-[#344E41] dark:text-[#E6ECE7] hover:text-[#588157]'
              }`}
              aria-expanded={toolsOpen}
            >
              <span>Tools</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} />
            </button>

            {toolsOpen && (
              <div className="absolute left-0 top-full pt-2 w-[540px] max-w-[90vw] z-50">
                <div className="lnw-nav-dropdown bg-white dark:bg-[#18281E] rounded-2xl shadow-xl border border-[#3A5A40]/15 dark:border-[#A3B18A]/25 p-4">
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#DAD7CD] dark:border-[#3A5A40]/40">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#3A5A40] dark:text-[#A3B18A]">
                      All 12 Home Intelligence Tools
                    </span>
                    <Link
                      href="/tools"
                      onClick={() => setToolsOpen(false)}
                      className="text-xs font-semibold text-[#588157] hover:underline no-underline"
                    >
                      View All Tools →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-80 overflow-y-auto">
                    {ALL_TOOLS.map((t) => (
                      <Link
                        key={t.slug}
                        href={`/tools/${t.slug}`}
                        onClick={() => setToolsOpen(false)}
                        className="px-3 py-2 rounded-xl text-xs font-medium text-[#344E41] dark:text-[#E6ECE7] hover:bg-[#DAD7CD]/50 dark:hover:bg-[#3A5A40]/40 hover:text-[#3A5A40] no-underline flex items-center gap-2"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#A3B18A]/35 text-[#3A5A40] dark:text-[#E6ECE7] text-[10px] font-bold inline-flex items-center justify-center shrink-0">
                          {t.toolNumber}
                        </span>
                        <span className="truncate">{t.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/guides" className={navLinkClass('/guides')}>
            Guides
          </Link>
          <Link href="/blog" className={navLinkClass('/blog')}>
            Blog
          </Link>
          <Link href="/about" className={navLinkClass('/about')}>
            About
          </Link>
          <Link href="/contact" className={navLinkClass('/contact')}>
            Contact
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools, guides..."
              aria-label="Search tools and guides"
              className="w-40 xl:w-52 pl-3.5 pr-9 py-2 text-xs rounded-full bg-[#DAD7CD]/45 dark:bg-[#1E3125] border border-[#3A5A40]/20 dark:border-[#A3B18A]/30 text-[#344E41] dark:text-white placeholder:text-[#3A5A40]/70 dark:placeholder:text-[#A3B18A]/80 focus:outline-none focus:border-[#588157]"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-2.5 text-[#3A5A40] dark:text-[#A3B18A] hover:text-[#588157] bg-transparent border-0 cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-9 h-9 rounded-full border border-[#3A5A40]/25 dark:border-[#A3B18A]/35 bg-[#F8F7F2] dark:bg-[#1E3125] text-[#344E41] dark:text-[#E6ECE7] hover:border-[#588157] inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#A3B18A]" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            href="/tools"
            className="lnw-btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5 no-underline whitespace-nowrap"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="md:hidden w-9 h-9 rounded-full border border-[#3A5A40]/25 dark:border-[#A3B18A]/35 bg-[#F8F7F2] dark:bg-[#1E3125] text-[#344E41] dark:text-[#E6ECE7] inline-flex items-center justify-center cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#A3B18A]" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg text-[#344E41] dark:text-white hover:bg-[#DAD7CD]/50 bg-transparent border-0"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-[#132018] border-t border-[#DAD7CD] dark:border-[#3A5A40]/40 px-4 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools, guides, articles..."
              className="flex-1 px-3.5 py-2 text-sm rounded-full bg-[#DAD7CD]/45 dark:bg-[#1E3125] border border-[#3A5A40]/20 text-[#344E41] dark:text-white"
            />
            <button type="submit" className="lnw-btn-primary px-4 py-2 text-xs">
              Search
            </button>
          </form>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link href="/" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-sm font-semibold text-[#344E41] dark:text-[#E6ECE7] hover:bg-[#DAD7CD]/40 no-underline">
              Home
            </Link>
            <Link href="/tools" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-sm font-semibold text-[#344E41] dark:text-[#E6ECE7] hover:bg-[#DAD7CD]/40 no-underline">
              Tools (12)
            </Link>
            <Link href="/guides" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-sm font-semibold text-[#344E41] dark:text-[#E6ECE7] hover:bg-[#DAD7CD]/40 no-underline">
              Guides
            </Link>
            <Link href="/blog" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-sm font-semibold text-[#344E41] dark:text-[#E6ECE7] hover:bg-[#DAD7CD]/40 no-underline">
              Blog
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-sm font-semibold text-[#344E41] dark:text-[#E6ECE7] hover:bg-[#DAD7CD]/40 no-underline">
              About
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-sm font-semibold text-[#344E41] dark:text-[#E6ECE7] hover:bg-[#DAD7CD]/40 no-underline">
              Contact
            </Link>
          </div>
          <Link
            href="/tools"
            onClick={() => setMobileOpen(false)}
            className="lnw-btn-primary w-full py-2.5 text-sm flex items-center justify-center gap-2 no-underline"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
