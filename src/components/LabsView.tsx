import { useMemo, useState } from 'react';
import { CalendarDays, FileText, FlaskConical, Info, Search, Stethoscope, TestTube2, TriangleAlert } from 'lucide-react';
import { labPanels, type Flag } from '../data/record';
import { useLang } from '../i18n';
import { Badge, Card, DocumentThumb, SectionTitle, SourceChips, flagMeta } from './ui';

interface Props {
  onOpenDoc: (id: number) => void;
}

const flagOrder: Flag[] = ['high', 'low', 'borderline', 'positive', 'negative', 'normal'];

export default function LabsView({ onOpenDoc }: Props) {
  const { t, n, jal, greg } = useLang();
  const [activeId, setActiveId] = useState(labPanels[0].id);
  const [query, setQuery] = useState('');
  const [flagFilter, setFlagFilter] = useState<Flag | 'all'>('all');

  const active = labPanels.find((p) => p.id === activeId) ?? labPanels[0];
  const orderedPanels = useMemo(() => {
    const toDateKey = (value: string) =>
      Number(
        value
          .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
          .replace(/\//g, ''),
      );
    return [...labPanels].sort((a, b) => toDateKey(b.date) - toDateKey(a.date));
  }, []);

  const allTests = useMemo(
    () => labPanels.flatMap((panel) => panel.groups.flatMap((group) => group.tests.map((test) => ({ ...test, panel })))),
    [],
  );
  const abnormalCount = allTests.filter((t) => ['high', 'low', 'borderline', 'positive'].includes(t.flag)).length;

  const visibleGroups = active.groups
    .map((group) => ({
      ...group,
      tests: group.tests.filter((test) => {
        if (flagFilter !== 'all' && test.flag !== flagFilter) return false;
        if (!query.trim()) return true;
        return `${test.name} ${test.value} ${test.ref}`.toLowerCase().includes(query.trim().toLowerCase());
      }),
    }))
    .filter((group) => group.tests.length > 0);

  const panelAbnormal = active.groups
    .flatMap((g) => g.tests)
    .filter((t) => ['high', 'low', 'borderline', 'positive'].includes(t.flag));

  return (
    <div className="space-y-5">
      <Card className="hero-wash animate-rise p-5 print-break">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#124d44] text-white">
                <FlaskConical size={17} />
              </span>
              <h1 className="text-lg font-extrabold tracking-tight text-[#143b33]">{t('آزمایش‌های تشخیصی')}</h1>
            </div>
            <p className="mt-2 max-w-xl text-[11.5px] leading-6 text-[#73817b]">
              {t('نتایج آزمایشگاهی با مقادیر مرجع سند؛ موارد خارج از محدوده با رنگ مشخص شده‌اند.')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('تعداد تست‌ها')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#3d5048]">
                {n(allTests.length)} {t('مورد')}
              </p>
            </div>
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('یافته غیرطبیعی / مرزی')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#a05a33]">
                {n(abnormalCount)} {t('مورد')}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 xl:grid-cols-12">
        <aside className="space-y-4 xl:col-span-3">
          <Card className="animate-rise overflow-hidden print-break">
            <div className="border-b border-[#eee9de] bg-[#faf8f2] px-4 py-3">
              <p className="text-[11px] font-semibold text-[#42564e]">{t('پنل‌های آزمایش')}</p>
            </div>
            <div className="divide-y divide-[#f0ece2]">
              {orderedPanels.map((panel) => {
                const isActive = panel.id === active.id;
                const abnormal = panel.groups.flatMap((g) => g.tests).filter((t) => ['high', 'low', 'borderline', 'positive'].includes(t.flag)).length;
                return (
                  <button
                    key={panel.id}
                    onClick={() => setActiveId(panel.id)}
                    className={`flex w-full items-start gap-2.5 px-4 py-3 text-start transition ${
                      isActive ? 'bg-[#eef5f1]' : 'hover:bg-[#fbfaf6]'
                    }`}
                  >
                    <span
                      className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-lg text-[10px] font-bold ${
                        isActive ? 'bg-[#15574c] text-white' : 'bg-[#f0ece1] text-[#7f8b84]'
                      }`}
                    >
                      <TestTube2 size={12} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className={`text-[10.5px] font-semibold leading-5 ${isActive ? 'text-[#14503f]' : 'text-[#43574f]'}`}>{t(panel.title)}</p>
                      <p className="mt-0.5 text-[9px] text-[#9aa49f]">
                        {jal(panel.date)} · {n(panel.groups.flatMap((g) => g.tests).length)} {t('تست')}
                      </p>
                      {abnormal > 0 && (
                        <span className="mt-1 inline-block rounded-full bg-[#f8e9dd] px-1.5 py-0.5 text-[8.5px] font-medium text-[#a8693c]">
                          {n(abnormal)} {t('یافته قابل توجه')}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="animate-rise p-4 print-break">
            <SectionTitle icon={Info} title={t('راهنمای علائم')} />
            <div className="mt-3 space-y-2">
              {flagOrder.map((flag) => (
                <button
                  key={flag}
                  onClick={() => setFlagFilter(flagFilter === flag ? 'all' : flag)}
                  className={`flex w-full items-center gap-2 rounded-lg border px-2.5 py-1.5 text-start transition ${
                    flagFilter === flag ? 'border-[#b9cfc2] bg-[#f1f7f3]' : 'border-transparent hover:bg-[#faf8f3]'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${flagToneDot(flag)}`} />
                  <span className={`text-[10px] font-medium ${flagMeta[flag].className}`}>{t(flagMeta[flag].label)}</span>
                  <span className="ms-auto text-[9px] text-[#a3aca7]">{n(allTests.filter((t) => t.flag === flag).length)}</span>
                </button>
              ))}
            </div>
            {flagFilter !== 'all' && (
              <button onClick={() => setFlagFilter('all')} className="mt-2 w-full rounded-lg border border-[#e5e0d4] py-1.5 text-[9.5px] text-[#6f7c76] hover:bg-white">
                {t('نمایش همه یافته‌ها')}
              </button>
            )}
          </Card>
        </aside>

        <div className="space-y-4 xl:col-span-9">
          <Card className="animate-rise overflow-hidden print-break">
            <div className="border-b border-[#eee9de] bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[14px] font-bold text-[#213e35]">{t(active.title)}</h2>
                    <Badge tone="teal">{t(active.lab)}</Badge>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-[#8b968f]">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={11} />
                      {jal(active.date)} — {greg(active.gregorian)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Stethoscope size={11} />
                      {t(active.doctor)}
                    </span>
                  </div>
                </div>
                <div className="relative no-print">
                  <Search size={13} className="absolute start-2.5 top-1/2 -translate-y-1/2 text-[#9aa5a0]" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t('جستجوی تست...')}
                    className="w-44 rounded-lg border border-[#e4dfd3] bg-[#fbfaf6] py-2 pe-2 ps-8 text-[10.5px] text-[#364b43] placeholder:text-[#a8b1ac] focus:border-[#9cbcac] focus:outline-none"
                  />
                </div>
              </div>

              {panelAbnormal.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#f0e1d2] bg-[#fdf8f2] px-3 py-2">
                  <TriangleAlert size={12} className="text-[#b87846]" />
                  <span className="text-[9.5px] font-medium text-[#94633c]">{t('یافته‌های قابل توجه:')}</span>
                  {panelAbnormal.slice(0, 6).map((t) => (
                    <span key={t.name} className="rounded-md border border-[#efddcb] bg-white px-1.5 py-0.5 font-latin text-[9px] text-[#9a6634]" dir="ltr">
                      {t.name} {t.value}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {active.note && (
              <div className="flex items-start gap-2 border-b border-[#f0ece2] bg-[#fbfaf6] px-4 py-2.5 text-[10px] leading-5 text-[#88948e]">
                <Info size={12} className="mt-0.5 shrink-0 text-[#a1aaa5]" />
                {t(active.note)}
              </div>
            )}

            {visibleGroups.length === 0 && (
              <div className="px-5 py-12 text-center text-[11px] text-[#8e9a94]">{t('تستی با این فیلتر پیدا نشد.')}</div>
            )}

            {visibleGroups.map((group) => (
              <div key={group.title}>
                <div className="flex items-center justify-between border-y border-[#f0ece2] bg-[#f8f6f0] px-4 py-2 first:border-t-0">
                  <p className="text-[10.5px] font-semibold text-[#52655d]">{t(group.title)}</p>
                  <p className="font-latin text-[8.5px] uppercase tracking-wider text-[#a3aca7]" dir="ltr">
                    {group.titleEn}
                  </p>
                </div>
                <div className="hidden grid-cols-[1.7fr_0.8fr_0.8fr_1.2fr] gap-3 border-b border-[#f1ede4] px-4 py-2 text-[9px] font-medium text-[#a1aaa5] sm:grid">
                  <span>{t('ستون تست')}</span>
                  <span>{t('نتیجه')}</span>
                  <span>{t('واحد')}</span>
                  <span>{t('محدوده مرجع')}</span>
                </div>
                <div className="divide-y divide-[#f4f1ea]">
                  {group.tests.map((test) => {
                    const meta = flagMeta[test.flag];
                    return (
                      <div
                        key={`${group.title}-${test.name}`}
                        className="grid grid-cols-[1.4fr_1fr] items-center gap-2 px-4 py-2.5 transition hover:bg-[#fcfbf7] sm:grid-cols-[1.7fr_0.8fr_0.8fr_1.2fr] sm:gap-3"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${flagToneDot(test.flag)}`} />
                          <span className="font-latin text-[11px] font-medium text-[#3d5149]" dir="ltr">
                            {test.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`font-latin text-[11.5px] font-semibold tabular ${meta.className}`} dir="ltr">
                            {test.value}
                          </span>
                          {test.flag !== 'normal' && test.flag !== 'negative' && (
                            <span className="hidden rounded border border-[#f0e1d2] bg-[#fdf8f2] px-1 py-0.5 text-[8px] font-medium text-[#a8693c] sm:inline">
                              {t(meta.label)}
                            </span>
                          )}
                        </div>
                        <span className="hidden font-latin text-[10px] text-[#8d9993] sm:block" dir="ltr">
                          {test.unit}
                        </span>
                        <span className="col-span-2 font-latin text-[9px] text-[#9aa5a0] sm:col-span-1" dir="ltr">
                          {test.ref}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eee9de] bg-[#fbfaf6] px-4 py-3">
              <SourceChips ids={active.sourceIds} onOpen={onOpenDoc} />
              <div className="flex gap-1.5">
                {active.sourceIds.slice(0, 3).map((id) => (
                  <div key={id} className="w-14">
                    <DocumentThumb id={id} onOpen={onOpenDoc} ratio="aspect-square" />
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="animate-rise p-4 print-break">
            <SectionTitle
              icon={FileText}
              title={t('جمع‌بندی آزمایشگاهی')}
              subtitle={t('خوانش سریع مهم‌ترین یافته‌های پنل‌های موجود')}
            />
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {[
                { title: 'ایمونولوژی', value: 'ANA / ANCA / Anti-CCP / Anti-dsDNA', text: 'همه در محدوده منفی — HLA-B27 منفی', tone: 'emerald' },
                { title: 'هماتولوژی', value: 'MCV 76.1 — MCH 24.5', text: 'میکروسیتوز خفیف با Hb نرمال؛ نیازمند بررسی آهن', tone: 'amber' },
                { title: 'التهاب', value: 'ESR 15 — CRP 7.0', text: 'هر دو در محدوده نرمال', tone: 'emerald' },
                { title: 'عفونت ادراری', value: 'Klebsiella pneumoniae', text: 'مقاومت به چند دارو؛ حساس به آمیکاسین/جنتامایسین', tone: 'rose' },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-[#eae5d9] bg-[#fbfaf6] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[10.5px] font-semibold text-[#43564e]">{t(item.title)}</p>
                    <span className={`h-1.5 w-1.5 rounded-full ${item.tone === 'emerald' ? 'bg-emerald-400' : item.tone === 'rose' ? 'bg-rose-400' : 'bg-amber-400'}`} />
                  </div>
                  <p className="mt-1 font-latin text-[9.5px] font-medium text-[#64756d]" dir="ltr">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[9.5px] leading-5 text-[#929d97]">{t(item.text)}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function flagToneDot(flag: Flag) {
  switch (flag) {
    case 'high':
    case 'positive':
      return 'bg-rose-500';
    case 'low':
      return 'bg-amber-500';
    case 'borderline':
      return 'bg-[#c07646]';
    case 'negative':
      return 'bg-emerald-500';
    default:
      return 'bg-slate-300';
  }
}
