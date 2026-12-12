import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../i18n/translations';
import { X, Globe2, Mail, Copy, Check, CheckCircle2, Send, Loader2, AlertTriangle } from 'lucide-react';
import { submitCityApplication } from '../lib/firebase';

interface BringToCityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONTACT_EMAIL = 'jihad@dawud.dev';

/** Select values are option indexes (-1 = nothing chosen) so the brief can be shown in any language. */
interface CityFormState {
  fullName: string;
  email: string;
  phone: string;
  cityCountry: string;
  role: number;
  collab: number;
  readiness: number[];
  payout: number;
  scope: number;
  area: string;
}

const INITIAL_FORM: CityFormState = {
  fullName: '',
  email: '',
  phone: '',
  cityCountry: '',
  role: -1,
  collab: -1,
  readiness: [],
  payout: -1,
  scope: -1,
  area: '',
};

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const inputCls =
  'w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-emerald-500';

export const BringToCityModal: React.FC<BringToCityModalProps> = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const cf = t.cityForm;
  const [form, setForm] = useState<CityFormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'failed' | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (ev: KeyboardEvent) => ev.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const set = <K extends keyof CityFormState>(key: K, value: CityFormState[K]) => setForm((prev) => ({ ...prev, [key]: value }));

  const toggleReadiness = (idx: number) =>
    setForm((prev) => ({
      ...prev,
      readiness: prev.readiness.includes(idx) ? prev.readiness.filter((i) => i !== idx) : [...prev.readiness, idx].sort(),
    }));

  const pick = (options: string[], idx: number, fallback: string) => (idx >= 0 ? options[idx] : fallback);

  const buildSummaryText = () => {
    const none = cf.notProvided;
    return [
      `=== ${cf.summaryHeader} ===`,
      `${cf.fullNameLabel}: ${form.fullName.trim()}`,
      `${cf.emailLabel}: ${form.email.trim()}`,
      `${cf.phoneLabel}: ${form.phone.trim() || none}`,
      `${cf.cityLabel}: ${form.cityCountry.trim()}`,
      `${cf.roleLabel}: ${pick(cf.roleOptions, form.role, none)}`,
      `${cf.collabLabel}: ${pick(cf.collabOptions, form.collab, none)}`,
      `${cf.readinessLabel}:`,
      ...(form.readiness.length ? form.readiness.map((i) => `  ✓ ${cf.readinessOptions[i]}`) : [`  – ${cf.readinessNone}`]),
      `${cf.payoutLabel}: ${pick(cf.payoutOptions, form.payout, none)}`,
      `${cf.scopeLabel}: ${pick(cf.scopeOptions, form.scope, none)}`,
      `${cf.areaLabel}:`,
      form.area.trim() || none,
    ].join('\n');
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (saving) return;
    if (!form.fullName.trim() || !EMAIL_RE.test(form.email.trim()) || !form.cityCountry.trim()) {
      setError(cf.validationError);
      return;
    }
    setError('');
    setSaving(true);
    // Stored with canonical English labels so reviewers see consistent values whatever language was used.
    const en = translations.en.cityForm;
    try {
      await submitCityApplication({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        cityCountry: form.cityCountry.trim(),
        roleType: pick(en.roleOptions, form.role, ''),
        collaboration: pick(en.collabOptions, form.collab, ''),
        readinessGates: form.readiness.map((i) => en.readinessOptions[i]),
        payoutMethod: pick(en.payoutOptions, form.payout, ''),
        budgetScope: pick(en.scopeOptions, form.scope, ''),
        challengeDetails: form.area.trim(),
        language,
      });
      setSaveStatus('saved');
    } catch (err) {
      console.error('City application save failed:', err);
      setSaveStatus('failed');
    } finally {
      setSaving(false);
      setSubmitted(true);
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(buildSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleEdit = () => {
    setSubmitted(false);
    setSaveStatus(null);
    setError('');
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[Global Trash Bounties] City Launch Qualification Brief — ${form.cityCountry.trim()}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const renderSelect = (id: string, label: string, options: string[], value: number, onChange: (v: number) => void) => (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-stone-300 mb-1.5">
        {label}
      </label>
      <select id={id} value={value} onChange={(ev) => onChange(Number(ev.target.value))} className={inputCls}>
        <option value={-1}>{cf.selectPlaceholder}</option>
        {options.map((opt, idx) => (
          <option key={idx} value={idx}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="city-modal-title"
        className="bg-stone-900 border border-stone-800 rounded-2xl sm:rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl text-stone-100 overflow-hidden"
        onClick={(ev) => ev.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="p-4 sm:p-5 border-b border-stone-800 flex items-center justify-between gap-3 bg-stone-950">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Globe2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] sm:text-xs font-mono text-emerald-400 font-semibold uppercase">{cf.badge}</div>
              <h3 id="city-modal-title" className="font-bold text-base sm:text-lg text-white font-['Outfit']">
                {cf.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors shrink-0"
            aria-label={cf.closeLabel}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto flex-1">
          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5 text-xs sm:text-sm">
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">{cf.subtitle}</p>

              {/* Partner Qualification Order */}
              <div className="p-3 sm:p-4 rounded-xl bg-stone-950 border border-stone-800">
                <div className="text-[11px] font-mono font-semibold text-emerald-400 uppercase tracking-wider mb-2">
                  {cf.qualificationLabel}
                </div>
                <ol className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-[11px] sm:text-xs">
                  {t.ops.qualificationOrder.map((step, i) => (
                    <li key={step} className="flex items-start gap-2 text-stone-300">
                      <span className="w-5 h-5 rounded-full bg-emerald-600/20 text-emerald-400 font-mono font-bold flex items-center justify-center shrink-0 text-[10px]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {error && (
                <div role="alert" className="p-3 rounded-xl bg-red-950/50 border border-red-500/40 text-red-300 text-xs">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city-name" className="block text-xs font-semibold text-stone-300 mb-1.5">
                    {cf.fullNameLabel} <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    id="city-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(ev) => set('fullName', ev.target.value)}
                    placeholder={cf.fullNamePlaceholder}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="city-email" className="block text-xs font-semibold text-stone-300 mb-1.5">
                    {cf.emailLabel} <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    id="city-email"
                    type="email"
                    required
                    autoComplete="email"
                    dir="ltr"
                    value={form.email}
                    onChange={(ev) => set('email', ev.target.value)}
                    placeholder={cf.emailPlaceholder}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="city-phone" className="block text-xs font-semibold text-stone-300 mb-1.5">
                    {cf.phoneLabel}
                  </label>
                  <input
                    id="city-phone"
                    type="tel"
                    autoComplete="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(ev) => set('phone', ev.target.value)}
                    placeholder={cf.phonePlaceholder}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="city-city" className="block text-xs font-semibold text-stone-300 mb-1.5">
                    {cf.cityLabel} <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    id="city-city"
                    type="text"
                    required
                    value={form.cityCountry}
                    onChange={(ev) => set('cityCountry', ev.target.value)}
                    placeholder={cf.cityPlaceholder}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {renderSelect('city-role', cf.roleLabel, cf.roleOptions, form.role, (v) => set('role', v))}
                {renderSelect('city-collab', cf.collabLabel, cf.collabOptions, form.collab, (v) => set('collab', v))}
              </div>

              {/* Readiness checkboxes */}
              <fieldset>
                <legend className="block text-xs font-semibold text-stone-300 mb-2">{cf.readinessLabel}</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {cf.readinessOptions.map((opt, idx) => {
                    const checked = form.readiness.includes(idx);
                    return (
                      <label
                        key={idx}
                        className={`p-2.5 rounded-xl border text-xs flex items-start gap-2.5 cursor-pointer transition-all ${
                          checked
                            ? 'bg-emerald-950/50 border-emerald-500 text-emerald-200'
                            : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleReadiness(idx)}
                          className="mt-0.5 w-4 h-4 accent-emerald-500 shrink-0"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {renderSelect('city-payout', cf.payoutLabel, cf.payoutOptions, form.payout, (v) => set('payout', v))}
                {renderSelect('city-scope', cf.scopeLabel, cf.scopeOptions, form.scope, (v) => set('scope', v))}
              </div>

              <div>
                <label htmlFor="city-area" className="block text-xs font-semibold text-stone-300 mb-1.5">
                  {cf.areaLabel}
                </label>
                <textarea
                  id="city-area"
                  rows={3}
                  maxLength={5000}
                  value={form.area}
                  onChange={(ev) => set('area', ev.target.value)}
                  placeholder={cf.areaPlaceholder}
                  className={inputCls}
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-[11px] text-stone-500">
                  {cf.directEmailNote}{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono text-stone-300 hover:text-white underline">
                    {CONTACT_EMAIL}
                  </a>
                </span>
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 disabled:cursor-wait text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 rtl:-scale-x-100" />}
                  <span>{saving ? cf.submittingBtn : cf.submitBtn}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="p-4 sm:p-5 bg-emerald-950/40 border border-emerald-500/40 rounded-2xl flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-base font-['Outfit'] mb-1">{cf.confirmTitle}</h4>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">{cf.confirmDesc}</p>
                </div>
              </div>

              {saveStatus === 'saved' && (
                <div className="p-3 bg-emerald-950/30 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{cf.savedNote}</span>
                </div>
              )}
              {saveStatus === 'failed' && (
                <div className="p-3 bg-amber-950/30 border border-amber-500/40 rounded-xl text-xs text-amber-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{cf.saveFailedNote}</span>
                </div>
              )}

              <pre className="p-4 bg-stone-950 border border-stone-800 rounded-xl text-xs font-mono text-stone-300 whitespace-pre-wrap overflow-x-auto leading-relaxed text-start">
                {buildSummaryText()}
              </pre>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={mailtoHref}
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>
                    {cf.sendEmailBtn} (<span dir="ltr">{CONTACT_EMAIL}</span>)
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="py-3 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? cf.copiedBtn : cf.copyBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleEdit}
                  className="py-3 px-4 rounded-xl bg-stone-950 hover:bg-stone-800 border border-stone-800 text-stone-400 font-semibold text-xs sm:text-sm transition-all"
                >
                  {cf.editBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
