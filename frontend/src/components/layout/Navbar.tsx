'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ChevronDown,
  Search,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react';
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
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHomePage = pathname === '/';
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close Tools dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
    setMobileOpen(false);
  };

  const navLinkClass = (href: string) => {
    const isActive = pathname === href;
    if (isActive) {
      return 'group relative px-3.5 xl:px-4 py-1.5 rounded-full text-[13px] xl:text-sm font-semibold text-white bg-gradient-to-r from-[#344E41] via-[#588157] to-[#6B9B6A] shadow-md shadow-[#588157]/35 border-0 transition-all duration-300 no-underline inline-flex flex-col items-center justify-center whitespace-nowrap';
    }
    return `group relative px-3.5 xl:px-4 py-1.5 rounded-full text-[13px] xl:text-sm font-semibold border-0 transition-all duration-300 no-underline inline-flex flex-col items-center justify-center whitespace-nowrap hover:-translate-y-0.5 ${
      isDark
        ? 'text-[#E6ECE7] hover:text-white hover:bg-white/10'
        : 'text-[#263B30] hover:text-[#1B3024] hover:bg-white/25'
    }`;
  };

  return (
    <header
      className={`${
        isHomePage
          ? 'fixed top-0 left-0 right-0 bg-transparent'
          : `sticky top-0 transition-colors duration-300 ${
              isDark ? 'bg-[#0A150F]/85 backdrop-blur-md' : 'bg-[#F8F7F2]/75 backdrop-blur-md'
            }`
      } z-50 w-full px-3 sm:px-5 lg:px-8 pt-3 pb-2 no-print pointer-events-none`}
    >
      {/* Transparent Glass Capsule Navbar */}
      <div
        className={`pointer-events-auto max-w-7xl mx-auto rounded-full px-3.5 sm:px-5 lg:px-6 flex items-center justify-between gap-2 xl:gap-3 transition-all duration-500 ease-out ${
          isDark
            ? scrolled
              ? 'h-[62px] bg-[#0D1912]/55 backdrop-blur-xl border border-[#A3B18A]/30 shadow-[0_14px_38px_-8px_rgba(0,0,0,0.55)]'
              : 'h-16 sm:h-[72px] bg-black/15 backdrop-blur-md border border-white/25 shadow-[0_8px_30px_rgba(0,0,0,0.2)]'
            : scrolled
            ? 'h-[62px] bg-white/55 backdrop-blur-xl border border-[#3A5A40]/25 shadow-[0_14px_38px_-8px_rgba(30,49,37,0.18)]'
            : 'h-16 sm:h-[72px] bg-white/15 backdrop-blur-md border border-[#3A5A40]/25 shadow-[0_8px_28px_rgba(30,49,37,0.08)]'
        }`}
      >
        {/* Left: Brand Logo */}
        <div className="shrink-0 transition-transform duration-300 hover:scale-[1.03]">
          <BrandLogo variant="light" size="md" />
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Primary Navigation">
          <Link href="/" className={navLinkClass('/')}>
            <span>Home</span>
            {pathname !== '/' && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-1/2 rounded-full bg-gradient-to-r from-[#588157] via-[#A3B18A] to-[#588157] transition-all duration-300" />
            )}
          </Link>

          {/* Tools Dropdown Tab */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setToolsOpen((prev) => !prev)}
              className={`group relative px-3.5 xl:px-4 py-1.5 rounded-full text-[13px] xl:text-sm font-semibold border-0 cursor-pointer inline-flex items-center gap-1 whitespace-nowrap transition-all duration-300 ${
                pathname.startsWith('/tools') || toolsOpen
                  ? 'text-white bg-gradient-to-r from-[#344E41] via-[#588157] to-[#6B9B6A] shadow-md shadow-[#588157]/35'
                  : isDark
                  ? 'bg-transparent text-[#E6ECE7] hover:text-white hover:bg-white/10 hover:-translate-y-0.5'
                  : 'bg-transparent text-[#263B30] hover:text-[#1B3024] hover:bg-white/25 hover:-translate-y-0.5'
              }`}
              aria-expanded={toolsOpen}
            >
              <span>Tools</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  toolsOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'
                }`}
              />
            </button>

            {/* 100% Solid Opaque Dropdown Panel (Not Transparent) */}
            {toolsOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[580px] max-w-[92vw] z-50">
                <div
                  className={`overflow-hidden rounded-3xl border shadow-[0_24px_60px_-12px_rgba(0,0,0,0.65)] ${
                    isDark
                      ? 'bg-[#0F2017] bg-gradient-to-br from-[#0F2017] via-[#152B1F] to-[#1D3B2B] border-[#A3B18A]/35'
                      : 'bg-white bg-gradient-to-br from-white via-[#F7FAF5] to-[#EBF2E8] border-[#3A5A40]/25'
                  }`}
                >
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#344E41] via-[#588157] to-[#A3B18A]" />

                  <div className="p-5">
                    <div
                      className={`flex items-center justify-between pb-3 mb-3 border-b ${
                        isDark ? 'border-[#A3B18A]/20' : 'border-[#DAD7CD]'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                          isDark ? 'text-[#A3B18A]' : 'text-[#3A5A40]'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#588157]" />
                        All 12 Home Intelligence Tools
                      </span>
                      <Link
                        href="/tools"
                        onClick={() => setToolsOpen(false)}
                        className={`group/all inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold no-underline transition-all duration-200 ${
                          isDark
                            ? 'text-[#E6ECE7] bg-[#244332] hover:bg-gradient-to-r hover:from-[#588157] hover:to-[#6B9B6A] hover:text-white'
                            : 'text-[#3A5A40] bg-[#E5EDE2] hover:bg-gradient-to-r hover:from-[#3A5A40] hover:to-[#588157] hover:text-white'
                        }`}
                      >
                        <span>View All Tools</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/all:translate-x-1" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto pr-1">
                      {ALL_TOOLS.map((t) => (
                        <Link
                          key={t.slug}
                          href={`/tools/${t.slug}`}
                          onClick={() => setToolsOpen(false)}
                          className={`group/item px-3 py-2.5 rounded-2xl text-xs font-semibold border no-underline flex items-center justify-between gap-2 transition-all duration-200 hover:shadow-sm ${
                            isDark
                              ? 'text-[#E6ECE7] bg-[#183123] border-[#A3B18A]/15 hover:border-[#588157] hover:bg-gradient-to-r hover:from-[#264935] hover:to-[#356348]'
                              : 'text-[#344E41] bg-[#F4F7F2] border-[#3A5A40]/10 hover:border-[#588157]/50 hover:bg-gradient-to-r hover:from-[#E7F0E4] hover:to-[#DCE9D8]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-6 h-6 rounded-full text-[11px] font-bold inline-flex items-center justify-center shrink-0 transition-all duration-200 group-hover/item:bg-gradient-to-br group-hover/item:from-[#3A5A40] group-hover/item:to-[#588157] group-hover/item:text-white group-hover/item:scale-110 ${
                                isDark
                                  ? 'bg-[#294D39] text-[#E6ECE7]'
                                  : 'bg-[#DCE6D8] text-[#3A5A40]'
                              }`}
                            >
                              {t.toolNumber}
                            </span>
                            <span className="truncate transition-transform duration-200 group-hover/item:translate-x-0.5">
                              {t.title}
                            </span>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#588157] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-200 shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/guides" className={navLinkClass('/guides')}>
            <span>Guides</span>
            {pathname !== '/guides' && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-1/2 rounded-full bg-gradient-to-r from-[#588157] via-[#A3B18A] to-[#588157] transition-all duration-300" />
            )}
          </Link>

          <Link href="/blog" className={navLinkClass('/blog')}>
            <span>Blog</span>
            {pathname !== '/blog' && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-1/2 rounded-full bg-gradient-to-r from-[#588157] via-[#A3B18A] to-[#588157] transition-all duration-300" />
            )}
          </Link>

          <Link href="/about" className={navLinkClass('/about')}>
            <span>About</span>
            {pathname !== '/about' && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-1/2 rounded-full bg-gradient-to-r from-[#588157] via-[#A3B18A] to-[#588157] transition-all duration-300" />
            )}
          </Link>

          <Link href="/contact" className={navLinkClass('/contact')}>
            <span>Contact</span>
            {pathname !== '/contact' && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-1/2 rounded-full bg-gradient-to-r from-[#588157] via-[#A3B18A] to-[#588157] transition-all duration-300" />
            )}
          </Link>
        </nav>

        {/* Right: Transparent Search, Theme Toggle & Gradient CTA */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools, guides..."
              aria-label="Search tools and guides"
              className={`h-9 w-48 lg:w-44 xl:w-52 focus:w-52 lg:focus:w-48 xl:focus:w-60 pl-3.5 pr-8 text-xs rounded-full border focus:outline-none focus:border-[#588157] focus:ring-2 focus:ring-[#588157]/30 transition-all duration-300 ${
                isDark
                  ? 'bg-white/10 border-white/25 text-white placeholder:text-white/75 focus:bg-[#0B1912]/90'
                  : 'bg-white/30 border-[#3A5A40]/25 text-[#263B30] placeholder:text-[#344E41]/75 focus:bg-white/90'
              }`}
            />
            <button
              type="submit"
              aria-label="Submit search"
              className={`w-7 h-7 rounded-full absolute right-1 inline-flex items-center justify-center bg-transparent border-0 cursor-pointer transition-all duration-200 ${
                isDark
                  ? 'text-white/85 hover:text-white hover:bg-white/15'
                  : 'text-[#3A5A40] hover:text-[#588157] hover:bg-white/30'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`w-9 h-9 shrink-0 rounded-full border hover:border-[#588157] hover:rotate-45 hover:scale-110 active:scale-95 hover:shadow-md hover:shadow-[#588157]/30 inline-flex items-center justify-center cursor-pointer transition-all duration-300 ${
              isDark
                ? 'border-white/25 bg-white/10 text-amber-300'
                : 'border-[#3A5A40]/25 bg-white/30 text-[#263B30]'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Multi-Stop Emerald Gradient CTA Pill */}
          <Link
            href="/tools"
            className="group relative overflow-hidden h-9 px-4 xl:px-5 shrink-0 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#2D4A36] via-[#588157] to-[#74A873] border border-white/25 shadow-[0_4px_16px_-3px_rgba(88,129,87,0.65)] hover:shadow-[0_8px_24px_-3px_rgba(116,168,115,0.85)] hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center justify-center gap-1.5 no-underline whitespace-nowrap transition-all duration-300"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <span className="relative z-10">Get Started</span>
            <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile & Tablet Menu Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`md:hidden w-9 h-9 rounded-full border hover:rotate-45 transition-transform duration-300 inline-flex items-center justify-center cursor-pointer ${
              isDark
                ? 'border-white/25 bg-white/10 text-amber-300'
                : 'border-[#3A5A40]/25 bg-white/30 text-[#263B30]'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className={`w-9 h-9 rounded-full bg-transparent border-0 inline-flex items-center justify-center cursor-pointer transition-colors ${
              isDark ? 'text-white hover:bg-white/10' : 'text-[#263B30] hover:bg-white/30'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Solid Mobile & Tablet Menu Drawer (Not Transparent) */}
      {mobileOpen && (
        <div
          className={`pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2 rounded-3xl border px-4 py-4 space-y-3 shadow-2xl ${
            isDark
              ? 'bg-[#0E1E15] bg-gradient-to-b from-[#0E1E15] to-[#173022] border-[#A3B18A]/35'
              : 'bg-white bg-gradient-to-b from-white to-[#EDF3EA] border-[#3A5A40]/25'
          }`}
        >
          <form onSubmit={handleSearchSubmit} className="md:hidden flex items-center gap-2">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools, guides, articles..."
              className={`flex-1 h-9 px-4 text-xs rounded-full border focus:outline-none focus:border-[#588157] ${
                isDark
                  ? 'bg-[#152B1F] border-[#A3B18A]/30 text-white placeholder:text-[#A3B18A]/80'
                  : 'bg-[#F4F7F2] border-[#3A5A40]/25 text-[#344E41]'
              }`}
            />
            <button
              type="submit"
              className="h-9 px-4 text-xs font-bold text-white rounded-full bg-gradient-to-r from-[#344E41] to-[#588157] border-0 cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
            {[
              { href: '/', label: 'Home', active: pathname === '/' },
              { href: '/tools', label: 'Tools (12)', active: pathname.startsWith('/tools') },
              { href: '/guides', label: 'Guides', active: pathname === '/guides' },
              { href: '/blog', label: 'Blog', active: pathname === '/blog' },
              { href: '/about', label: 'About', active: pathname === '/about' },
              { href: '/contact', label: 'Contact', active: pathname === '/contact' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2 px-3.5 rounded-2xl text-sm font-semibold no-underline transition-colors ${
                  item.active
                    ? 'bg-gradient-to-r from-[#344E41] to-[#588157] text-white'
                    : isDark
                    ? 'text-[#E6ECE7] bg-[#162C20] hover:bg-[#224231]'
                    : 'text-[#344E41] bg-[#F4F7F2] hover:bg-[#E4EDE1]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <Link
            href="/tools"
            onClick={() => setMobileOpen(false)}
            className="md:hidden w-full h-10 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#2D4A36] via-[#588157] to-[#74A873] shadow-md flex items-center justify-center gap-2 no-underline"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}