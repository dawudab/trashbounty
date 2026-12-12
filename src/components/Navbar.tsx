import React, { useEffect, useRef, useState } from 'react';
import { CurrencyType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';
import { Leaf, Menu, X, FileText, Globe, Globe2, ChevronDown } from 'lucide-react';

interface NavbarProps {
  currency: CurrencyType;
  onCurrencyToggle: (currency: CurrencyType) => void;
  onOpenProspectus: () => void;
  onOpenCityModal: () => void;
}

const LANGUAGES: { code: Language; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'ar', label: 'العربية', short: 'عربي' },
];

const CURRENCIES: { code: CurrencyType; short: string; title: string }[] = [
  { code: 'USD', short: '$ USD', title: 'US Dollars ($)' },
  { code: 'MRU', short: 'MRU', title: 'Mauritanian Ouguiya (MRU)' },
];

/** Segmented pill control shared by the desktop dropdown and the mobile menu. */
function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { code: T; short: string; title?: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <div className="text-[11px] font-medium uppercase tracking-wider text-stone-400 mb-1.5">{label}</div>
      <div role="radiogroup" aria-label={label} className="flex bg-stone-950/80 border border-white/10 rounded-lg p-0.5 text-xs font-mono">
        {options.map((o) => (
          <button
            key={o.code}
            type="button"
            role="radio"
            aria-checked={value === o.code}
            title={o.title}
            onClick={() => onChange(o.code)}
            className={`flex-1 px-2 py-1.5 rounded-md whitespace-nowrap transition-colors ${
              value === o.code ? 'bg-emerald-600 text-white font-bold shadow-sm' : 'text-stone-400 hover:text-white'
            }`}
          >
            {o.short}
          </button>
        ))}
      </div>
    </div>
  );
}

export const Navbar: React.FC<NavbarProps> = ({ currency, onCurrencyToggle, onOpenProspectus, onOpenCityModal }) => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: t.nav.vision, href: '#vision' },
    { label: t.nav.howItWorks, href: '#workflow' },
    { label: t.nav.simulator, href: '#demo' },
    { label: t.nav.security, href: '#security' },
    { label: t.nav.evidence, href: '#evidence' },
    { label: t.nav.faq, href: '#faq' },
  ];

  const activeLangShort = LANGUAGES.find((l) => l.code === language)?.short ?? 'EN';

  // Close the dropdown on outside click / Escape; Escape also closes the mobile menu.
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Close the mobile menu when the viewport grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setMobileMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const openProspectus = () => {
    setMoreOpen(false);
    setMobileMenuOpen(false);
    onOpenProspectus();
  };

  const openCity = () => {
    setMobileMenuOpen(false);
    onOpenCityModal();
  };

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-stone-950/95 backdrop-blur-md border-b border-stone-800/80 text-stone-100 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 shrink-0 group rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <span className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center shadow-md shadow-emerald-950/40 group-hover:scale-105 transition-transform">
            <Leaf className="w-4 h-4 text-white" />
          </span>
          <span dir="ltr" className="font-bold text-base sm:text-lg tracking-tight text-white font-['Outfit'] whitespace-nowrap">
            Global<span className="text-emerald-400">TrashBounties</span>
          </span>
        </a>

        {/* Center: section links (desktop) */}
        <div className="hidden lg:flex items-center justify-center gap-3 xl:gap-6 text-[13px] xl:text-sm font-medium">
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

        {/* Right: preferences dropdown, primary CTA, hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div ref={moreRef} className="relative hidden lg:block">
            <button
              type="button"
              onClick={() => setMoreOpen((o) => !o)}
              aria-haspopup="true"
              aria-expanded={moreOpen}
              title={t.nav.moreBtn}
              className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border text-xs font-mono whitespace-nowrap transition-colors ${
                moreOpen
                  ? 'bg-stone-800 border-white/20 text-white'
                  : 'bg-stone-900 border-stone-800 text-stone-300 hover:text-white hover:border-stone-700'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {activeLangShort} · {currency}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute end-0 top-full mt-2 w-64 z-50 p-3 space-y-3 bg-zinc-900/95 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl"
              >
                <Segmented label={t.nav.languageLabel} options={LANGUAGES} value={language} onChange={setLanguage} />
                <Segmented label={t.nav.currencyLabel} options={CURRENCIES} value={currency} onChange={onCurrencyToggle} />
                <div className="border-t border-white/10" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={openProspectus}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-sm text-stone-200 hover:bg-white/5 whitespace-nowrap transition-colors"
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>{t.nav.prospectusBtn}</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={openCity}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm whitespace-nowrap transition-colors"
          >
            <Globe2 className="w-3.5 h-3.5 lg:hidden xl:inline" />
            <span>{t.nav.bringToCityBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label={t.nav.toggleMenu}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 -me-2 text-stone-300 hover:text-white rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <div
        className={`lg:hidden grid transition-[grid-template-rows] duration-300 ease-out ${
          mobileMenuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
      >
        <div className="overflow-hidden">
          <div className="border-t border-stone-800 px-4 sm:px-6 pt-3 pb-5 space-y-4 max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg bg-stone-900/60 border border-stone-800/80 text-stone-300 hover:text-emerald-400 hover:bg-stone-800 whitespace-nowrap truncate transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Segmented label={t.nav.languageLabel} options={LANGUAGES} value={language} onChange={setLanguage} />
              <Segmented label={t.nav.currencyLabel} options={CURRENCIES} value={currency} onChange={onCurrencyToggle} />
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={openCity}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md whitespace-nowrap"
              >
                <Globe2 className="w-4 h-4" />
                <span>{t.nav.bringToCityBtn}</span>
              </button>
              <button
                type="button"
                onClick={openProspectus}
                className="w-full py-3 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-200 text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>{t.nav.prospectusBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
