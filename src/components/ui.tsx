import { useState, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowUpLeft, FileText, X } from 'lucide-react';
import { cn } from '../utils/cn';
import { docSrc, documents, person, type Category } from '../data/record';
import { useLang } from '../i18n';

export type Tone = 'teal' | 'sky' | 'amber' | 'rose' | 'violet' | 'slate' | 'emerald' | 'indigo' | 'cream';

const toneClasses: Record<Tone, string> = {
  teal: 'bg-teal-50 text-teal-800 border-teal-200/70',
  sky: 'bg-sky-50 text-sky-800 border-sky-200/70',
  amber: 'bg-amber-50 text-amber-800 border-amber-200/70',
  rose: 'bg-rose-50 text-rose-800 border-rose-200/70',
  violet: 'bg-violet-50 text-violet-800 border-violet-200/70',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200/70',
  indigo: 'bg-indigo-50 text-indigo-800 border-indigo-200/70',
  cream: 'bg-[#f3ede1] text-[#7a5735] border-[#e4d7c3]',
};

const dotClasses: Record<Tone, string> = {
  teal: 'bg-teal-500',
  sky: 'bg-sky-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  violet: 'bg-violet-500',
  slate: 'bg-slate-400',
  emerald: 'bg-emerald-500',
  indigo: 'bg-indigo-500',
  cream: 'bg-[#c07646]',
};

export function Badge({
  children,
  tone = 'slate',
  dot = false,
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-none whitespace-nowrap',
        toneClasses[tone],
        className,
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', dotClasses[tone])} />}
      {children}
    </span>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cn('rounded-2xl border border-[#e6e1d5] bg-white card-shadow', className)}>
      {children}
    </section>
  );
}

export function SectionTitle({
  icon: Icon,
  title,
  subtitle,
  action,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap items-start justify-between gap-3', className)}>
      <div className="flex items-start gap-3">
        {Icon && (
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#e0e8e2] bg-[#f3f8f4] text-[#15574c]">
            <Icon size={17} strokeWidth={1.8} />
          </span>
        )}
        <div>
          <h2 className="text-[15px] font-bold tracking-tight text-[#17241f]">{title}</h2>
          {subtitle && <p className="mt-1 text-[11.5px] leading-5 text-[#7b8781]">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = 'teal',
}: {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  tone?: Tone;
}) {
  return (
    <div className="rounded-2xl border border-[#e7e2d6] bg-white px-4 py-3.5 card-shadow">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-medium text-[#7d8883]">{label}</p>
        <span className={cn('grid h-7 w-7 place-items-center rounded-lg border', toneClasses[tone])}>
          <Icon size={14} strokeWidth={1.8} />
        </span>
      </div>
      <p className="mt-2 text-[22px] font-extrabold leading-none tracking-tight text-[#123c34] tabular">{value}</p>
      {hint && <p className="mt-1.5 text-[10px] text-[#98a29d]">{hint}</p>}
    </div>
  );
}

export function categoryTone(category: Category): Tone {
  switch (category) {
    case 'آزمایش':
      return 'teal';
    case 'تصویربرداری':
      return 'sky';
    case 'ویزیت':
      return 'indigo';
    case 'بستری':
      return 'amber';
    case 'اقدام':
      return 'violet';
    case 'پاتولوژی':
      return 'rose';
    case 'دارو':
      return 'emerald';
    default:
      return 'slate';
  }
}

export const flagMeta = {
  normal: { label: 'طبیعی', tone: 'slate' as Tone, className: 'text-[#53615c]' },
  high: { label: 'بالا', tone: 'rose' as Tone, className: 'text-rose-700' },
  low: { label: 'پایین', tone: 'amber' as Tone, className: 'text-amber-700' },
  borderline: { label: 'مرزی', tone: 'cream' as Tone, className: 'text-[#9a6634]' },
  positive: { label: 'مثبت', tone: 'rose' as Tone, className: 'text-rose-700' },
  negative: { label: 'منفی', tone: 'emerald' as Tone, className: 'text-emerald-700' },
} as const;

export function SourceChips({
  ids,
  onOpen,
  label,
}: {
  ids: number[];
  onOpen: (id: number) => void;
  label?: string;
}) {
  const { t, n } = useLang();
  if (!ids.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[10px] text-[#97a19c]">{label ?? t('اسناد منبع')}:</span>
      {ids.map((id) => {
        const doc = documents.find((d) => d.id === id);
        return (
          <button
            key={id}
            onClick={() => onOpen(id)}
            className="inline-flex items-center gap-1 rounded-md border border-[#e1ddd2] bg-[#faf8f3] px-1.5 py-1 text-[10px] font-medium text-[#5d6d66] transition hover:border-[#b9cdc2] hover:bg-white hover:text-[#134f45]"
            title={doc ? t(doc.title) : undefined}
          >
            <FileText size={10} strokeWidth={1.8} />
            {t('سند')} {n(id)}
          </button>
        );
      })}
    </div>
  );
}

export function DocumentThumb({
  id,
  onOpen,
  className,
  ratio = 'aspect-[4/3]',
}: {
  id: number;
  onOpen: (id: number) => void;
  className?: string;
  ratio?: string;
}) {
  const { t } = useLang();
  const doc = documents.find((d) => d.id === id);
  if (!doc) return null;
  return (
    <button
      onClick={() => onOpen(id)}
      className={cn(
        'group relative w-full overflow-hidden rounded-xl border border-[#e3ded2] bg-[#f2efe8] text-start',
        ratio,
        className,
      )}
    >
      <img
        src={docSrc(id)}
        alt={t(doc.title)}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-[#0b2f2a]/70 via-transparent to-transparent opacity-80" />
      <span className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2">
        <span className="line-clamp-1 text-[10px] font-medium text-white/95">{t(doc.short)}</span>
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/90 text-[#124a40]">
          <ArrowUpLeft size={12} />
        </span>
      </span>
    </button>
  );
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const { t } = useLang();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true">
      <button className="absolute inset-0 bg-[#071d19]/65 backdrop-blur-sm animate-fade" onClick={onClose} aria-label={t('بستن')} />
      <div
        className={cn(
          'relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#fbf9f4] shadow-2xl animate-rise',
          wide ? 'max-w-5xl' : 'max-w-2xl',
        )}
      >
        <header className="flex items-start justify-between gap-4 border-b border-[#e5e0d4] bg-white px-5 py-4">
          <div>
            <h3 className="text-sm font-bold text-[#15352e]">{title}</h3>
            {subtitle && <p className="mt-1 text-[11px] text-[#7c8882]">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e3ded2] bg-[#faf8f3] text-[#5c6b65] transition hover:bg-[#efe9dd]"
            aria-label={t('بستن')}
          >
            <X size={15} />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-auto">{children}</div>
      </div>
    </div>
  );
}

export function InfoRow({ label, value, icon: Icon }: { label: string; value: ReactNode; icon?: LucideIcon }) {
  return (
    <div className="flex items-start gap-2 py-1.5">
      {Icon && <Icon size={13} className="mt-1 shrink-0 text-[#9aa8a2]" strokeWidth={1.8} />}
      <div className="min-w-0">
        <p className="text-[10px] text-[#96a19c]">{label}</p>
        <p className="mt-0.5 text-[12px] font-medium leading-5 text-[#32433e]">{value}</p>
      </div>
    </div>
  );
}

export function PriorityBadge({ priority }: { priority: 'فوری' | 'کوتاه‌مدت' | 'دوره‌ای' }) {
  const { t } = useLang();
  const map = {
    فوری: { tone: 'rose' as Tone, label: 'فوری' },
    'کوتاه‌مدت': { tone: 'amber' as Tone, label: 'کوتاه‌مدت' },
    'دوره‌ای': { tone: 'teal' as Tone, label: 'دوره‌ای' },
  };
  return (
    <Badge tone={map[priority].tone} dot>
      {t(map[priority].label)}
    </Badge>
  );
}

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#d9d4c7] bg-white/60 px-6 py-12 text-center">
      <p className="text-sm font-medium text-[#6f7d77]">{text}</p>
    </div>
  );
}

export function PatientAvatar({
  className,
  textClass,
  fallbackClass,
}: {
  className?: string;
  textClass?: string;
  fallbackClass?: string;
}) {
  const { lang } = useLang();
  const [failed, setFailed] = useState(false);
  return (
    <span className={cn('relative grid shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#15574c] to-[#0b3831] text-[#e8f0e9]', className)}>
      {!failed ? (
        <img
          src={person.photo}
          alt=""
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className={cn('font-extrabold', textClass ?? 'text-[13px]', fallbackClass)}>
          {lang === 'fa' ? 'ش.م' : 'S.M'}
        </span>
      )}
    </span>
  );
}
