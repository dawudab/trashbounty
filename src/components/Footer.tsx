import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Leaf, Globe2 } from 'lucide-react';

interface FooterProps {
  onOpenProspectus: () => void;
  onOpenCityModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenProspectus, onOpenCityModal }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-stone-950 text-stone-400 py-12 sm:py-16 border-t border-stone-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bring Global Trash Bounties to My City CTA Banner */}
        <div className="mb-10 sm:mb-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-stone-900 to-stone-900 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              {t.footer.cityCtaTag}
            </span>
            <h4 className="text-lg sm:text-2xl font-bold text-white font-['Outfit'] mb-1.5">
              {t.footer.cityCtaTitle}
            </h4>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              {t.footer.cityCtaDesc}
            </p>
          </div>
          <button
            onClick={onOpenCityModal}
            className="shrink-0 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg transition-all hover:-translate-y-0.5"
          >
            <Globe2 className="w-4 h-4" />
            <span>{t.footer.cityCtaBtn}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          
          {/* Brand & Mission */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shrink-0">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-white font-['Outfit']">
                Global<span className="text-emerald-400">TrashBounties</span>
              </span>
            </div>
            <p className="text-stone-400 leading-relaxed text-xs">
              {t.footer.desc}
            </p>
            <div className="text-[11px] font-mono text-emerald-400">
              {t.footer.location}
            </div>
          </div>

          {/* Core Protocol */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs uppercase tracking-wider font-mono">
              {t.footer.archTitle}
            </h5>
            <ul className="space-y-2">
              <li><a href="#vision" className="hover:text-emerald-400 transition-colors">{t.nav.vision}</a></li>
              <li><a href="#workflow" className="hover:text-emerald-400 transition-colors">{t.nav.howItWorks}</a></li>
              <li><a href="#demo" className="hover:text-emerald-400 transition-colors">{t.nav.simulator}</a></li>
              <li><a href="#calculator" className="hover:text-emerald-400 transition-colors">{t.calculator.title}</a></li>
              <li><a href="#evidence" className="hover:text-emerald-400 transition-colors">{t.evidence.title}</a></li>
            </ul>
          </div>

          {/* Security & Vetting */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs uppercase tracking-wider font-mono">
              {t.footer.trustTitle}
            </h5>
            <ul className="space-y-2">
              <li><a href="#security" className="hover:text-emerald-400 transition-colors">{t.security.title}</a></li>
              <li><a href="#vetting" className="hover:text-emerald-400 transition-colors">{t.vetting.title}</a></li>
              <li><a href="#faq" className="hover:text-emerald-400 transition-colors">{t.faq.title}</a></li>
            </ul>
          </div>

          {/* Resources & Contact */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs uppercase tracking-wider font-mono">
              {t.footer.docTitle}
            </h5>
            <div className="space-y-2.5">
              <button
                onClick={onOpenProspectus}
                className="text-left rtl:text-right text-emerald-400 hover:text-emerald-300 font-medium block"
              >
                {t.footer.prospectusLink}
              </button>
              <p className="text-[11px] text-stone-500 leading-relaxed">
                {t.footer.contactInquiries}
              </p>
              <a
                href="mailto:jihad@dawud.dev"
                className="text-stone-300 hover:text-white font-mono text-[11px] block underline"
              >
                jihad@dawud.dev
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stone-500 text-center sm:text-left rtl:sm:text-right">
          <div>
            &copy; {new Date().getFullYear()} {t.footer.rights}
          </div>
          <div className="font-mono text-stone-400">
            {t.footer.integrations}
          </div>
        </div>
      </div>
    </footer>
  );
};
