import React, { useState } from 'react';
import { CurrencyType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Leaf, Menu, X, FileText, Smartphone, Globe, ChevronDown } from 'lucide-react';

interface NavbarProps {
  currency: CurrencyType;
  onCurrencyToggle: (currency: CurrencyType) => void;
  onOpenProspectus: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currency,
  onCurrencyToggle,
  onOpenProspectus,
}) => {
  const { language, setLanguage, t, isRTL } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const navLinks = [
    { label: t.nav.vision, href: '#vision' },
    { label: t.nav.howItWorks, href: '#workflow' },
    { label: t.nav.simulator, href: '#demo' },
    { label: t.nav.security, href: '#security' },
    { label: t.nav.evidence, href: '#evidence' },
    { label: t.nav.faq, href: '#faq' },
  ];

  const languages = [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'fr', label: 'Français', short: 'FR' },
    { code: 'ar', label: 'العربية', short: 'عربي' },
  ] as const;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/95 backdrop-blur-md border-b border-stone-800/80 text-stone-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Logo & Civic Tag */}
          <a 
            href="#" 
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-950/40 group-hover:scale-105 transition-transform">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg sm:text-xl tracking-tight text-white font-['Outfit']">
                Nouakchott<span className="text-emerald-400">Bounty</span>
              </span>
              <span className="text-[10px] font-mono text-stone-400 border border-stone-800 bg-stone-900 rounded px-1.5 py-0.5 hidden sm:inline-block">
                🇲🇷 RIM
              </span>
            </div>
          </a>

          {/* Decluttered Desktop Nav Links */}
          <div className="hidden xl:flex items-center space-x-7 text-xs sm:text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-stone-300 hover:text-emerald-400 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action Tools: Language, Currency, Actions */}
          <div className="hidden md:flex items-center space-x-2.5 sm:space-x-3 shrink-0">
            
            {/* Language Switcher - Segmented Pill */}
            <div className="flex items-center bg-stone-900 border border-stone-800 rounded-lg p-0.5 text-xs font-mono">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`px-2 py-1 rounded-md transition-all ${
                    language === l.code
                      ? 'bg-emerald-600 text-white font-bold shadow-sm'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                  title={l.label}
                >
                  {l.short}
                </button>
              ))}
            </div>

            {/* Currency Switcher */}
            <div className="flex items-center bg-stone-900 border border-stone-800 rounded-lg p-0.5 text-xs font-mono">
              <button
                onClick={() => onCurrencyToggle('USD')}
                className={`px-2 py-1 rounded-md transition-all ${
                  currency === 'USD'
                    ? 'bg-stone-700 text-emerald-400 font-bold'
                    : 'text-stone-400 hover:text-white'
                }`}
                title="US Dollars ($)"
              >
                $
              </button>
              <button
                onClick={() => onCurrencyToggle('MRU')}
                className={`px-2 py-1 rounded-md transition-all ${
                  currency === 'MRU'
                    ? 'bg-stone-700 text-emerald-400 font-bold'
                    : 'text-stone-400 hover:text-white'
                }`}
                title="Mauritanian Ouguiya (MRU)"
              >
                MRU
              </button>
            </div>

            {/* Read Prospectus Secondary CTA */}
            <button
              onClick={onOpenProspectus}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-300 bg-stone-900 hover:bg-stone-800 border border-stone-800 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.nav.prospectusBtn}</span>
            </button>

            {/* Launch App Demo Primary CTA */}
            <a
              href="#demo"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 rounded-lg shadow-sm transition-all hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{t.nav.demoBtn}</span>
            </a>
          </div>

          {/* Mobile Right Bar: Language pill + Hamburger */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Quick Language Toggle on Mobile */}
            <button
              onClick={() => {
                const nextLang = language === 'en' ? 'fr' : language === 'fr' ? 'ar' : 'en';
                setLanguage(nextLang);
              }}
              className="px-2 py-1 text-xs font-mono font-bold bg-stone-900 border border-stone-800 rounded text-emerald-400 flex items-center gap-1"
              title="Switch language"
            >
              <Globe className="w-3 h-3 text-stone-400" />
              <span>{language.toUpperCase()}</span>
            </button>

            {/* Currency Pill */}
            <button
              onClick={() => onCurrencyToggle(currency === 'USD' ? 'MRU' : 'USD')}
              className="px-2 py-1 text-xs font-mono font-bold bg-stone-900 border border-stone-800 rounded text-stone-300"
              title="Toggle currency"
            >
              {currency}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-300 hover:text-white rounded-lg focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-stone-950 border-b border-stone-800 px-4 pt-3 pb-6 space-y-4 shadow-2xl">
          
          {/* Mobile Languages Bar */}
          <div className="flex items-center justify-between bg-stone-900 p-2 rounded-xl border border-stone-800 text-xs">
            <span className="text-stone-400 font-mono flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              Language:
            </span>
            <div className="flex gap-1 font-mono">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`px-2.5 py-1 rounded text-xs transition-all ${
                    language === l.code
                      ? 'bg-emerald-600 text-white font-bold'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {l.short}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Links Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg bg-stone-900/60 border border-stone-800/80 text-stone-300 hover:text-emerald-400 hover:bg-stone-800 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProspectus();
              }}
              className="w-full py-3 text-center text-xs font-semibold text-stone-200 bg-stone-900 border border-stone-800 rounded-xl flex items-center justify-center gap-2 hover:bg-stone-850"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>{t.nav.prospectusBtn} (PDF)</span>
            </button>

            <a
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 text-center text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl flex items-center justify-center gap-2 shadow-md"
            >
              <Smartphone className="w-4 h-4" />
              <span>{t.nav.demoBtn}</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
