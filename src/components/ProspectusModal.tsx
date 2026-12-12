import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SAMPLE_IMPACT_RECEIPT, JOB_TIMELINE, formatMoney } from '../data/mockData';
import { X, Printer, BookOpen, FlaskConical, Mail } from 'lucide-react';

interface ProspectusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PAGE_COUNT = 6;
const CONTACT_EMAIL = 'jihad@dawud.dev';

const Card: React.FC<{ title?: string; children: React.ReactNode; tone?: string }> = ({ title, children, tone = 'text-white' }) => (
  <div className="p-3.5 sm:p-4 bg-stone-950 rounded-xl border border-stone-800">
    {title && <strong className={`block mb-1.5 text-sm ${tone}`}>{title}</strong>}
    {children}
  </div>
);

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-1 text-xs text-stone-300">
    {items.map((it) => (
      <li key={it} className="flex gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
        <span>{it}</span>
      </li>
    ))}
  </ul>
);

const Table: React.FC<{ headers: string[]; rows: string[][]; accent?: (col: number) => string }> = ({ headers, rows, accent }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-start text-xs border border-stone-800">
      <thead className="bg-stone-950 text-stone-200 border-b border-stone-800 font-mono">
        <tr>
          {headers.map((h) => (
            <th key={h} className="p-3 text-start">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-stone-800">
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((cell, j) => (
              <td key={j} className={`p-3 align-top ${j === 0 ? 'font-bold text-white' : ''} ${accent?.(j) ?? ''}`}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const ProspectusModal: React.FC<ProspectusModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const p = t.prospectus;
  const ops = t.ops;
  const [activePage, setActivePage] = useState<number>(1);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const receipt = SAMPLE_IMPACT_RECEIPT;

  const pages: Record<number, React.ReactNode> = {
    1: (
      <>
        <div className="space-y-3">
          {p.summary.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <Card title={p.coreTitle} tone="text-emerald-400">
            <Bullets items={p.coreItems} />
          </Card>
          <Card title={p.adapterTitle} tone="text-amber-400">
            <Bullets items={p.adapterItems} />
          </Card>
        </div>
        <Card title={t.roadmap.expansionUnitTitle} tone="text-emerald-400">
          <p className="text-xs text-stone-300">{t.roadmap.expansionUnitFormula}</p>
        </Card>
        <div className="grid sm:grid-cols-2 gap-3">
          <Card title={ops.donorMsgTag}>
            <p className="text-xs text-stone-300">{ops.donorSteps.map((s) => s.title).join(' → ')}</p>
          </Card>
          <Card title={ops.workerMsgTag}>
            <p className="text-xs text-stone-300">{ops.workerSteps.map((s) => s.title).join(' → ')}</p>
          </Card>
        </div>
      </>
    ),
    2: (
      <>
        <Table headers={p.rolesHeaders} rows={p.roles.map((r) => [r.role, r.resp, r.vetting])} />
        <Card title={ops.separationTitle} tone="text-purple-400">
          <p className="text-xs text-stone-300">{ops.separationDesc}</p>
        </Card>
      </>
    ),
    3: (
      <>
        <Table
          headers={p.econHeaders}
          rows={p.econRows.map((r) => [r.name, r.pct, r.logic])}
          accent={(col) => (col === 1 ? 'font-mono text-emerald-400 whitespace-nowrap' : '')}
        />
        <Card title={p.tiersTitle}>
          <Bullets items={p.tiers} />
        </Card>
      </>
    ),
    4: (
      <>
        <p>{p.receiptIntro}</p>
        <div className="p-4 bg-stone-950 border border-stone-800 rounded-xl font-mono text-xs space-y-1">
          {receipt.payouts.map((line) => (
            <div key={line.role} className="flex justify-between gap-3">
              <span className="text-stone-300">
                {t.evidence.roleLabels[line.role]} ({line.percent}%)
              </span>
              <span className="text-emerald-400">{formatMoney(line.amountUSD, 'USD')}</span>
            </div>
          ))}
          <div className="pt-2 mt-1 border-t border-stone-800 text-stone-500 font-sans">{t.evidence.ledgerFormula}</div>
        </div>
        <Card title={t.evidence.privacyTitle} tone="text-amber-300">
          <Bullets items={t.evidence.privacyItems} />
        </Card>
        <Card title={ops.timelineTitle}>
          <ol className="flex flex-wrap gap-1.5 text-[11px]">
            {JOB_TIMELINE.map((s, i) => (
              <li key={s} className="px-2 py-0.5 rounded bg-stone-900 border border-stone-800 text-stone-300">
                <span className="font-mono text-emerald-400">{i + 1}.</span> {ops.statuses[s]}
              </li>
            ))}
          </ol>
          <p className="text-[11px] text-stone-400 mt-2">
            <strong className="text-stone-300">{ops.exceptionsLabel}:</strong> {ops.exceptions.map((x) => x.name).join(' · ')}
          </p>
        </Card>
      </>
    ),
    5: (
      <>
        <div>
          <h4 className="text-sm font-bold text-white mb-2">{ops.gatesTitle}</h4>
          <div className="grid sm:grid-cols-2 gap-3">
            {ops.gates.map((g, i) => (
              <Card key={g.name} title={`${i + 1}. ${g.name}`} tone="text-emerald-400">
                <Bullets items={g.items} />
              </Card>
            ))}
          </div>
        </div>
        <Card title={ops.stopTitle} tone="text-amber-400">
          <p className="text-xs text-stone-300 mb-2">{ops.stopDesc}</p>
          <p className="text-xs text-stone-400 mb-2">
            <strong className="text-stone-300">{ops.stopTriggersLabel}:</strong> {ops.stopTriggers.join(' · ')}
          </p>
          <Bullets items={ops.stopProtections} />
        </Card>
        <Card title={ops.disposalTitle} tone="text-amber-400">
          <Bullets items={ops.disposalLayers.map((l) => `${l.title}: ${l.desc}`)} />
        </Card>
      </>
    ),
    6: (
      <>
        <div>
          <h4 className="text-sm font-bold text-white mb-2">{ops.sprintTag}</h4>
          <ol className="grid sm:grid-cols-2 gap-2">
            {ops.sprintDays.map((d) => (
              <li key={d.day} className="p-3 bg-stone-950 border border-stone-800 rounded-lg text-xs">
                <span className="font-mono text-emerald-400 font-bold">{d.day}</span> · <strong className="text-white">{d.title}</strong>
                <div className="text-stone-400">{d.desc}</div>
              </li>
            ))}
          </ol>
        </div>
        <Card title={ops.qualificationTitle}>
          <p className="text-xs text-stone-300">{ops.qualificationOrder.map((q, i) => `${i + 1}. ${q}`).join(' → ')}</p>
        </Card>
        <Card title={t.roadmap.scorecardTag} tone="text-emerald-400">
          <Bullets items={t.roadmap.scorecardKpis.map((k) => `${k.label} — ${k.note}`)} />
        </Card>
        <Card title={ops.citiesTitle}>
          <Bullets items={ops.cities.map((c) => `${c.name}: ${c.status}`)} />
          <p className="text-[11px] text-stone-500 mt-2">{ops.citiesDisclaimer}</p>
        </Card>
        <Card title={p.contactTitle}>
          <p className="text-xs text-stone-300">
            {p.contactDesc}{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-1 font-mono text-emerald-400 hover:text-emerald-300 underline">
              <Mail className="w-3.5 h-3.5" />
              {CONTACT_EMAIL}
            </a>
          </p>
        </Card>
      </>
    ),
  };

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="prospectus-title"
        className="bg-stone-900 border border-stone-800 rounded-2xl sm:rounded-3xl w-full max-w-4xl max-h-[92vh] sm:max-h-[90vh] flex flex-col shadow-2xl text-stone-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="p-3.5 sm:p-5 border-b border-stone-800 flex items-center justify-between gap-3 bg-stone-950">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] sm:text-xs font-mono text-emerald-400 font-semibold uppercase">{p.officialBadge}</div>
              <h3 id="prospectus-title" className="font-bold text-sm sm:text-lg text-white font-['Outfit'] truncate">
                {p.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-stone-300 bg-stone-800 hover:bg-stone-700 rounded-lg transition-colors border border-stone-700"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{p.printBtn}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors"
              aria-label={p.closeLabel}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Page Tabs */}
        <div className="bg-stone-950/80 px-3 sm:px-6 py-2 border-b border-stone-800 flex items-center gap-1 overflow-x-auto no-scrollbar text-xs">
          {p.pageTitles.map((title, i) => (
            <button
              key={title}
              type="button"
              onClick={() => setActivePage(i + 1)}
              aria-current={activePage === i + 1 ? 'page' : undefined}
              className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all ${
                activePage === i + 1 ? 'bg-emerald-600 text-white font-bold' : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
              }`}
            >
              <span className="font-mono">{i + 1}.</span> {title}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-4 sm:p-8 lg:p-10 overflow-y-auto flex-1 text-stone-300 leading-relaxed text-xs sm:text-sm space-y-5">
          <div className="border-b border-stone-800 pb-4">
            <span className="text-xs font-mono text-emerald-400 block mb-1">
              {p.docLabel} {activePage}
            </span>
            <h2 className="text-xl sm:text-3xl font-bold text-white font-['Outfit']">{p.pageTitles[activePage - 1]}</h2>
          </div>

          <div className="p-3 rounded-xl border border-amber-500/30 bg-amber-950/20 flex items-start gap-2 text-[11px] sm:text-xs text-amber-200/90">
            <FlaskConical className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-amber-300">{ops.blueprintBadge}.</strong> {ops.blueprintNote}
            </span>
          </div>

          {pages[activePage]}
        </div>

        {/* Pagination */}
        <div className="p-3.5 sm:p-5 bg-stone-950 border-t border-stone-800 flex items-center justify-between text-xs">
          <button
            type="button"
            disabled={activePage === 1}
            onClick={() => setActivePage((n) => Math.max(1, n - 1))}
            className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-40 text-stone-200 transition-colors"
          >
            {p.prevBtn}
          </button>
          <span className="font-mono text-stone-400 text-[11px] sm:text-xs">
            {p.pageLabel} {activePage} / {PAGE_COUNT}
          </span>
          <button
            type="button"
            disabled={activePage === PAGE_COUNT}
            onClick={() => setActivePage((n) => Math.min(PAGE_COUNT, n + 1))}
            className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-semibold transition-colors"
          >
            {p.nextBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
