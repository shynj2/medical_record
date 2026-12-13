import { useMemo, useState } from 'react';
import { CalendarDays, FileText, FolderOpen, ImageIcon, Search, X } from 'lucide-react';
import { categoryOrder, documents, docSrc, type Category } from '../data/record';
import { useLang } from '../i18n';
import { Badge, Card, EmptyState, categoryTone } from './ui';

interface Props {
  onOpenDoc: (id: number) => void;
}

export default function DocumentsView({ onOpenDoc }: Props) {
  const { t, n, jal } = useLang();
  const [category, setCategory] = useState<Category | 'همه'>('همه');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim();
    const toDateKey = (value: string) =>
      Number(
        value
          .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
          .replace(/\//g, ''),
      );
    return documents
      .filter((doc) => {
        if (category !== 'همه' && doc.category !== category) return false;
        if (!q) return true;
        return `${doc.title} ${doc.short} ${doc.center} ${doc.date} ${t(doc.title)} ${t(doc.short)} ${t(doc.center)}`.includes(q);
      })
      .sort((a, b) => toDateKey(b.date) - toDateKey(a.date));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, query]);

  return (
    <div className="space-y-5">
      <Card className="hero-wash animate-rise p-5 print-break">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#124d44] text-white">
                <FolderOpen size={17} />
              </span>
              <h1 className="text-lg font-extrabold tracking-tight text-[#143b33]">{t('آرشیو اسناد اصلی')}</h1>
            </div>
            <p className="mt-2 max-w-xl text-[11.5px] leading-6 text-[#73817b]">
              {t('نسخه‌های تصویری آزمایش‌ها، تصویربرداری، نسخه‌ها و گزارش‌های پاتولوژی؛ برای مشاهده بزرگ‌تر روی هر سند کلیک کنید.')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('کل اسناد')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#3d5048]">
                {n(documents.length)} {t('سند تصویری')}
              </p>
            </div>
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('دسترسی')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#3d5048]">{t('ذخیره‌شده در پرونده')}</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5 no-print">
          <button
            onClick={() => setCategory('همه')}
            className={`rounded-full border px-3 py-1.5 text-[10.5px] font-medium transition ${
              category === 'همه' ? 'border-[#124d44] bg-[#124d44] text-white' : 'border-[#e4dfd3] bg-white text-[#6f7c76] hover:bg-[#f7f4ec]'
            }`}
          >
            {t('همه')} ({n(documents.length)})
          </button>
          {categoryOrder.map((cat) => {
            const count = documents.filter((d) => d.category === cat).length;
            if (!count) return null;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3 py-1.5 text-[10.5px] font-medium transition ${
                  category === cat ? 'border-[#124d44] bg-[#124d44] text-white' : 'border-[#e4dfd3] bg-white text-[#6f7c76] hover:bg-[#f7f4ec]'
                }`}
              >
                {t(cat)} ({n(count)})
              </button>
            );
          })}
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={13} className="absolute start-2.5 top-1/2 -translate-y-1/2 text-[#9aa5a0]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('جستجو در عنوان، مرکز یا تاریخ...')}
            className="w-full rounded-xl border border-[#e4dfd3] bg-white py-2.5 pe-8 ps-8 text-[10.5px] text-[#364b43] placeholder:text-[#a8b1ac] focus:border-[#9cbcac] focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[#a0aaa5]">
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 && <EmptyState text={t('سندی با این مشخصات پیدا نشد.')} />}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
        {filtered.map((doc) => (
          <button
            key={doc.id}
            onClick={() => onOpenDoc(doc.id)}
            className="group animate-rise overflow-hidden rounded-2xl border border-[#e6e1d5] bg-white text-start card-shadow transition hover:-translate-y-0.5 hover:border-[#bfd2c7]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eeeae1]">
              <img
                src={docSrc(doc.id)}
                alt={t(doc.title)}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061e1a]/55 via-transparent to-transparent opacity-70" />
              <span className="absolute end-2 top-2">
                <Badge tone={categoryTone(doc.category)} className="border-white/50 bg-white/90 backdrop-blur">
                  {t(doc.category)}
                </Badge>
              </span>
              <span className="absolute bottom-2 start-2 flex items-center gap-1 rounded-md bg-black/35 px-1.5 py-0.5 text-[8.5px] font-medium text-white backdrop-blur">
                <ImageIcon size={9} />
                {t('سند')} {n(doc.id)}
              </span>
            </div>
            <div className="p-3">
              <p className="line-clamp-2 min-h-[32px] text-[10.5px] font-semibold leading-5 text-[#33473f]">{t(doc.title)}</p>
              <p className="mt-1 line-clamp-1 text-[9px] text-[#97a29c]">{t(doc.center)}</p>
              <p className="mt-1.5 flex items-center gap-1 text-[9px] text-[#8b968f]">
                <CalendarDays size={9} />
                {jal(doc.date)}
              </p>
              {doc.note && <p className="mt-1.5 rounded-md bg-[#fdf6ef] px-1.5 py-1 text-[8px] leading-4 text-[#a07a55]">{t(doc.note)}</p>}
            </div>
          </button>
        ))}
      </div>

      <Card className="mt-2 flex flex-col items-start justify-between gap-2 p-4 sm:flex-row sm:items-center print-break">
        <div className="flex items-start gap-2">
          <FileText size={14} className="mt-0.5 shrink-0 text-[#a1aaa5]" />
          <p className="text-[9.5px] leading-5 text-[#8d9993]">
            {t('تصاویر اصلی بدون دستکاری محتوای پزشکی و فقط با بهبود کیفیت برای خوانایی در این آرشیو قرار گرفته‌اند. برخی اسناد تکراری حذف شده‌اند.')}
          </p>
        </div>
        <Badge tone="cream">
          {n(documents.length)} {t('سند یکتا از ۳۲ فایل دریافتی')}
        </Badge>
      </Card>
    </div>
  );
}
