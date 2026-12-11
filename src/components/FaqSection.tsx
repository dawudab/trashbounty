import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Search, ChevronDown, MessageSquare } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const categories = [
    { id: 'all', label: t.faq.cats.all },
    { id: 'donors', label: t.faq.cats.donors },
    { id: 'workers', label: t.faq.cats.workers },
    { id: 'security', label: t.faq.cats.security },
    { id: 'mauritania', label: t.faq.cats.mauritania },
  ];

  const filteredFaqs = t.faq.items.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">
            {t.faq.tagline}
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {t.faq.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">
            {t.faq.desc}
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6 sm:mb-8 max-w-xl mx-auto">
          <Search className="w-4 h-4 sm:w-5 sm:h-5 text-stone-400 absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.faq.searchPlaceholder}
            className="w-full pl-11 rtl:pl-4 rtl:pr-11 pr-16 py-3 sm:py-3.5 rounded-xl bg-stone-950 border border-stone-800 text-xs sm:text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 rtl:right-auto rtl:left-4 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-white"
            >
              {t.faq.clear}
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-stone-950 text-stone-400 border border-stone-800 hover:text-white hover:border-stone-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center text-xs sm:text-sm text-stone-400 bg-stone-950 rounded-2xl border border-stone-800">
              {t.faq.notFound}
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-stone-950 border border-stone-800 rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left rtl:text-right p-4 sm:p-6 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <span className="font-bold text-sm sm:text-base md:text-lg text-white font-['Outfit'] pr-2 rtl:pr-0 rtl:pl-2">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-stone-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-emerald-400' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-1 text-xs sm:text-sm md:text-base text-stone-300 leading-relaxed border-t border-stone-900/60 font-sans">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Direct Contact Callout */}
        <div className="mt-10 sm:mt-14 p-5 sm:p-6 bg-stone-950 border border-stone-800 rounded-2xl text-center">
          <h4 className="font-bold text-white text-sm sm:text-base font-['Outfit'] mb-1">
            {t.faq.contactTitle}
          </h4>
          <p className="text-xs text-stone-400 mb-3 sm:mb-4 max-w-lg mx-auto leading-relaxed">
            {t.faq.contactDesc}
          </p>
          <a
            href="mailto:davionbase@gmail.com"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.faq.contactAction}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
