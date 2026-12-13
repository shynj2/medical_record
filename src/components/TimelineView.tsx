import { useMemo, useState } from 'react';
import { CalendarDays, ChevronDown, ChevronUp, FileText, Filter, Search, SlidersHorizontal, Star, X } from 'lucide-react';
import { timeline, categoryOrder, type Category } from '../data/record';
import { useLang } from '../i18n';
import { Badge, Card, DocumentThumb, SectionTitle, SourceChips, categoryTone, EmptyState } from './ui';

interface Props {
  onOpenDoc: (id: number) => void;
}

const monthNames: Record<string, string> = {
  '01': 'فروردین',
  '02': 'اردیبهشت',
  '03': 'خرداد',
  '04': 'تیر',
  '05': 'مرداد',
  '06': 'شهریور',
  '07': 'مهر',
  '08': 'آبان',
  '09': 'آذر',
  '10': 'دی',
  '11': 'بهمن',
  '12': 'اسفند',
  '۰۱': 'فروردین',
  '۰۲': 'اردیبهشت',
  '۰۳': 'خرداد',
  '۰۴': 'تیر',
  '۰۵': 'مرداد',
  '۰۶': 'شهریور',
  '۰۷': 'مهر',
  '۰۸': 'آبان',
  '۰۹': 'آذر',
  '۱۰': 'دی',
  '۱۱': 'بهمن',
  '۱۲': 'اسفند',
};

export default function TimelineView({ onOpenDoc }: Props) {
  const { t, n, jal, greg } = useLang();
  const [filter, setFilter] = useState<Category | 'همه'>('همه');
  const [query, setQuery] = useState('');
  const [importantOnly, setImportantOnly] = useState(false);
  const [expanded, setExpanded] = useState<string | null>('methacholine');

  const groupLabel = (date: string) => {
    const [year, month] = date.split('/');
    return `${t(monthNames[month] ?? month)} ${jal(year)}`;
  };

  const filtered = useMemo(() => {
    const q = query.trim();
    return timeline.filter((event) => {
      if (filter !== 'همه' && event.category !== filter) return false;
      if (importantOnly && !event.important) return false;
      if (!q) return true;
      const haystack = `${event.title} ${event.summary} ${event.details?.join(' ') ?? ''} ${event.date} ${event.gregorian} ${t(event.title)} ${t(event.summary)}`;
      return haystack.includes(q);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, query, importantOnly]);

  const groups = useMemo(() => {
    const map = new Map<string, typeof timeline>();
    filtered.forEach((event) => {
      const label = groupLabel(event.date);
      if (!map.has(label)) map.set(label, []);
      map.get(label)!.push(event);
    });
    return Array.from(map.entries());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered]);

  return (
    <div className="space-y-5">
      <Card className="hero-wash animate-rise p-5 print-break">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#124d44] text-white">
                <CalendarDays size={17} />
              </span>
              <h1 className="text-lg font-extrabold tracking-tight text-[#143b33]">{t('سیر زمانی پرونده')}</h1>
            </div>
            <p className="mt-2 max-w-xl text-[11.5px] leading-6 text-[#73817b]">
              {t('تمام اطلاعات پزشکی موجود، مرتب‌شده بر اساس تاریخ سند. هر رویداد به تصویر سند اصلی خود متصل است.')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('بازه زمانی')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#3d5048]">{t('شهریور ۱۴۰۴ — آذر ۱۴۰۵')}</p>
            </div>
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('رویدادهای نمایش‌داده‌شده')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#3d5048]">
                {n(filtered.length)} {t('از')} {n(timeline.length)}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 xl:grid-cols-12">
        <aside className="space-y-4 xl:col-span-3">
          <Card className="animate-rise p-4 print-break">
            <SectionTitle icon={SlidersHorizontal} title={t('فیلترها')} />
            <div className="relative mt-3">
              <Search size={13} className="absolute start-2.5 top-1/2 -translate-y-1/2 text-[#9aa5a0]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('جستجو در عنوان یا شرح...')}
                className="w-full rounded-xl border border-[#e4dfd3] bg-[#fbfaf6] py-2 pe-8 ps-8 text-[11px] text-[#364b43] placeholder:text-[#a8b1ac] focus:border-[#9cbcac] focus:outline-none"
              />
              {query && (
                <button onClick={() => setQuery('')} className="absolute end-2 top-1/2 -translate-y-1/2 text-[#a0aaa5]">
                  <X size={12} />
                </button>
              )}
            </div>
            <button
              onClick={() => setImportantOnly((v) => !v)}
              className={`mt-2.5 flex w-full items-center justify-between rounded-lg border px-2.5 py-2 text-[10.5px] font-medium transition ${
                importantOnly
                  ? 'border-[#c07646]/40 bg-[#fbf1e7] text-[#955f34]'
                  : 'border-[#e7e2d6] bg-[#fbfaf6] text-[#75837d] hover:bg-white'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Star size={12} className={importantOnly ? 'fill-[#c07646] text-[#c07646]' : ''} />
                {t('فقط یافته‌های مهم')}
              </span>
              <span className={`h-3.5 w-6 rounded-full p-0.5 transition ${importantOnly ? 'bg-[#c07646]' : 'bg-[#d8d3c7]'}`}>
                <span
                  className={`block h-2.5 w-2.5 rounded-full bg-white transition ${
                    importantOnly ? 'ltr:translate-x-2.5 rtl:-translate-x-2.5' : ''
                  }`}
                />
              </span>
            </button>

            <p className="mt-4 flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-wider text-[#a0aaa5]">
              <Filter size={10} />
              {t('دسته‌بندی')}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <button
                onClick={() => setFilter('همه')}
                className={`rounded-full border px-2.5 py-1 text-[10px] font-medium transition ${
                  filter === 'همه' ? 'border-[#124d44] bg-[#124d44] text-white' : 'border-[#e4dfd3] bg-white text-[#6f7c76] hover:bg-[#f7f4ec]'
                }`}
              >
                {t('همه')} ({n(timeline.length)})
              </button>
              {categoryOrder.map((cat) => {
                const count = timeline.filter((e) => e.category === cat).length;
                if (!count) return null;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`rounded-full border px-2.5 py-1 text-[10px] font-medium transition ${
                      filter === cat ? 'border-[#124d44] bg-[#124d44] text-white' : 'border-[#e4dfd3] bg-white text-[#6f7c76] hover:bg-[#f7f4ec]'
                    }`}
                  >
                    {t(cat)} ({n(count)})
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="animate-rise overflow-hidden print-break">
            <div className="border-b border-[#eee9de] bg-[#faf8f2] px-4 py-3">
              <p className="text-[11px] font-semibold text-[#42564e]">{t('گاه‌شمار در یک نگاه')}</p>
            </div>
            <div className="space-y-2.5 p-3.5">
              {[
                { year: '۱۴۰۴', label: 'شروع بررسی چشم و توده ملتحمه', date: 'شهریور ۱۴۰۴', tone: 'indigo' as const },
                { year: '۱۴۰۵', label: 'پنل جامع آزمایشگاهی و HLA', date: 'خرداد ۱۴۰۵', tone: 'teal' as const },
                { year: '۱۴۰۵', label: 'تصویربرداری سینوس، ریه و DXA', date: 'تیر — مرداد ۱۴۰۵', tone: 'sky' as const },
                { year: '۱۴۰۵', label: 'پاتولوژی شوانوم ملتحمه', date: 'مهر ۱۴۰۵', tone: 'rose' as const },
                { year: '۱۴۰۵', label: 'بستری و درمان عفونت ادراری', date: 'آبان ۱۴۰۵', tone: 'amber' as const },
                { year: '۱۴۰۵', label: 'اسپیرومتری و تست متاکولین', date: 'آذر ۱۴۰۵', tone: 'emerald' as const },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-2.5 rounded-lg px-1 py-1">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15574c]" />
                  <div>
                    <p className="text-[10.5px] font-medium leading-5 text-[#3e524a]">{t(item.label)}</p>
                    <p className="text-[9px] text-[#a1aaa5]">
                      {t(item.date)} — {jal(item.year)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </aside>

        <div className="space-y-5 xl:col-span-9">
          {groups.length === 0 && <EmptyState text={t('رویدادی با این فیلترها پیدا نشد.')} />}
          {groups.map(([label, events]) => (
            <div key={label} className="animate-rise">
              <div className="mb-2.5 flex items-center gap-3">
                <span className="rounded-lg border border-[#dcd7ca] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#56665e]">{label}</span>
                <span className="h-px flex-1 bg-[#e2ded2]" />
                <span className="text-[9.5px] text-[#a1aaa5]">
                  {n(events.length)} {t('رویداد')}
                </span>
              </div>
              <div className="space-y-3">
                {events.map((event) => {
                  const isOpen = expanded === event.id;
                  return (
                    <Card key={event.id} className="overflow-hidden print-break">
                      <button
                        onClick={() => setExpanded(isOpen ? null : event.id)}
                        className="flex w-full items-start gap-3 px-4 py-4 text-start transition hover:bg-[#fbfaf5] sm:gap-4 sm:px-5"
                      >
                        <div className="hidden w-[64px] shrink-0 flex-col items-center rounded-xl border border-[#e9e4d8] bg-[#faf8f2] px-2 py-2 sm:flex">
                          <span className="text-[16px] font-extrabold leading-none text-[#15574c] tabular">
                            {jal(event.date.split('/')[2])}
                          </span>
                          <span className="mt-1 text-[9px] text-[#8f9b95]">{t(monthNames[event.date.split('/')[1]])}</span>
                          <span className="mt-0.5 text-[8.5px] text-[#a8b1ac]">{jal(event.date.split('/')[0])}</span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge tone={categoryTone(event.category)}>{t(event.category)}</Badge>
                            {event.important && (
                              <span className="flex items-center gap-1 text-[9px] font-medium text-[#a06a42]">
                                <Star size={9} className="fill-[#c07646] text-[#c07646]" />
                                {t('یافته مهم')}
                              </span>
                            )}
                            <span className="ms-auto text-[9.5px] text-[#a0aaa5]">{greg(event.gregorian)}</span>
                          </div>
                          <h3 className="mt-1.5 text-[12.5px] font-bold leading-6 text-[#283f37] sm:text-[13px]">{t(event.title)}</h3>
                          <p className="mt-1 text-[10.5px] leading-6 text-[#77847e]">{t(event.summary)}</p>
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="flex items-center gap-1 text-[9.5px] text-[#a0aaa5]">
                              <CalendarDays size={10} />
                              {jal(event.date)}
                            </span>
                            <span className="no-print flex items-center gap-1 rounded-md border border-[#e5e0d4] bg-[#fbfaf6] px-2 py-1 text-[9.5px] font-medium text-[#67766f]">
                              {isOpen ? t('بستن جزئیات') : t('جزئیات')}
                              {isOpen ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                            </span>
                          </div>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="animate-fade border-t border-[#eee9de] bg-[#fdfcf8] px-4 py-4 sm:px-5">
                          {event.details && event.details.length > 0 && (
                            <ul className="space-y-2">
                              {event.details.map((detail) => (
                                <li key={detail} className="flex items-start gap-2 text-[10.5px] leading-6 text-[#5e6e67]">
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8fa99d]" />
                                  {t(detail)}
                                </li>
                              ))}
                            </ul>
                          )}
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#eee9de] pt-3">
                            <SourceChips ids={event.sourceIds} onOpen={onOpenDoc} />
                            <div className="flex gap-1.5">
                              {event.sourceIds.slice(0, 3).map((id) => (
                                <div key={id} className="w-16">
                                  <DocumentThumb id={id} onOpen={onOpenDoc} ratio="aspect-square" />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex items-center justify-center gap-1.5 py-2 text-[9.5px] text-[#a1aaa5]">
            <FileText size={11} />
            {t('پایان فهرست رویدادهای منطبق با فیلتر')}
          </div>
        </div>
      </div>
    </div>
  );
}
