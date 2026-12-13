import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  BedDouble,
  CalendarDays,
  ChevronLeft,
  CircleAlert,
  ClipboardList,
  Droplet,
  Eye,
  FileText,
  FlaskConical,
  Gauge,
  HeartPulse,
  IdCard,
  Microscope,
  Phone,
  Pill,
  Ruler,
  ScanLine,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  TriangleAlert,
  UserRound,
  Weight,
  Wind,
} from 'lucide-react';
import {
  person,
  problems,
  timeline,
  stats,
  labPanels,
  imaging,
  followUps,
  clinicalSummary,
} from '../data/record';
import { useLang } from '../i18n';
import { Badge, Card, PatientAvatar, PriorityBadge, SectionTitle, SourceChips, StatCard, categoryTone, type Tone } from './ui';

interface Props {
  onOpenDoc: (id: number) => void;
  onNavigate: (view: string) => void;
}

const severityMeta: Record<string, { bar: string; tone: Tone }> = {
  high: { bar: 'bg-rose-400', tone: 'rose' },
  medium: { bar: 'bg-amber-400', tone: 'amber' },
  low: { bar: 'bg-teal-400', tone: 'teal' },
};

const statusTone: Record<string, Tone> = {
  فعال: 'rose',
  'تحت پیگیری': 'amber',
  'حل‌شده': 'emerald',
  'خوش‌خیم': 'teal',
};

const alerts = [
  {
    title: 'ضایعه پستان چپ — نیازمند ارزیابی فوری',
    detail: 'ضایعه ۱۵×۱۰ میلی‌متر در HRCT توراکس؛ سونوگرافی اختصاصی و مشاوره تخصصی توصیه می‌شود.',
    docId: 14,
    icon: CircleAlert,
  },
  {
    title: 'کلبسیلا مقاوم به چند دارو',
    detail: 'حساسیت فقط به آمیکاسین و جنتامایسین ثبت شده؛ ادامه درمان باید هدفمند باشد.',
    docId: 29,
    icon: ShieldAlert,
  },
  {
    title: 'پیگیری سقط اخیر',
    detail: 'سونوگرافی ساک حاملگی را رویت نکرد؛ ویزیت درمانگاه زنان در اولویت است.',
    docId: 21,
    icon: HeartPulse,
  },
];

export default function Dashboard({ onOpenDoc, onNavigate }: Props) {
  const { lang, t, n, jal, greg, shamsi } = useLang();
  const recent = timeline.slice(0, 5);
  const keyLabs = labPanels.find((p) => p.id === 'cbc');

  return (
    <div className="space-y-5">
      {/* ---------------- Patient hero ---------------- */}
      <Card className="overflow-hidden hero-wash animate-rise print-break">
        <div className="border-b border-[#e9e4d8]/80 px-5 pt-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[10.5px] font-medium text-[#7e8b85]">
              <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-500" />
              {t('پرونده فعال')}
              <span className="text-[#c8c2b5]">/</span>
              {t('آخرین به‌روزرسانی:')} {shamsi(person.lastVisit)}
            </div>
            <div className="flex items-center gap-1.5">
              <Badge tone="cream">
                {t('ساخته‌شده از')} {n(stats.documents)} {t('سند اصلی')}
              </Badge>
              <button
                onClick={() => onNavigate('summary')}
                className="no-print inline-flex items-center gap-1 rounded-lg border border-[#dfd9cc] bg-white/80 px-2.5 py-1.5 text-[10.5px] font-medium text-[#4b5d56] transition hover:bg-white"
              >
                {t('خلاصه بالینی')}
                <ArrowLeft size={12} className="rtl:block ltr:rotate-180" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-5 py-5 sm:px-6 sm:py-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <PatientAvatar className="h-[70px] w-[70px] sm:h-[78px] sm:w-[78px] shadow-lg shadow-teal-900/20" textClass="text-[19px]" />
                <span className="absolute -bottom-1.5 -start-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-[#c07646] text-white">
                  <BadgeCheck size={13} />
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-[24px] font-extrabold leading-tight tracking-tight text-[#123a32] sm:text-[27px]">
                    {lang === 'fa' ? person.name : person.nameEn}
                  </h1>
                  <Badge tone="teal" dot className="mt-0.5">
                    {t('فعال')}
                  </Badge>
                </div>
                <p className="mt-1 font-latin text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#97a29c]">
                  {lang === 'fa' ? person.nameEn : person.name}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Badge tone="rose">{t('آسم / AWD')}</Badge>
                  <Badge tone="sky">{t('سینوزیت مزمن')}</Badge>
                  <Badge tone="teal">{t('شوانوم ملتحمه — پس از اکسیزیون')}</Badge>
                  <Badge tone="amber">{t('عفونت ادراری اخیر')}</Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:border-s lg:border-[#e9e4d8] lg:pe-6">
              {[
                { icon: CalendarDays, label: 'تاریخ تولد', value: jal(person.dob), hint: greg(person.dobGregorian) },
                { icon: UserRound, label: 'سن / جنسیت', value: `${t(person.ageAtLastVisit)} — ${t(person.sex)}`, hint: t(person.maritalStatus) },
                { icon: IdCard, label: 'کد ملی', value: jal(person.nationalId), hint: `${t('پرونده')}: ${jal(person.fileNumber)}` },
                { icon: Ruler, label: 'قد', value: t(person.height), hint: t('ثبت در اسپیرومتری') },
                { icon: Weight, label: 'وزن', value: t(person.weight), hint: t(person.bmi) },
                { icon: Phone, label: 'تماس / شهر', value: jal(person.phone), hint: t(person.city) },
              ].map((item) => (
                <div key={item.label} className="min-w-0">
                  <p className="flex items-center gap-1 text-[10px] text-[#98a29d]">
                    <item.icon size={11} strokeWidth={1.8} />
                    {t(item.label)}
                  </p>
                  <p className="mt-1 truncate text-[12px] font-semibold text-[#2e463f]" title={item.value}>
                    {item.value}
                  </p>
                  <p className="mt-0.5 truncate text-[9.5px] text-[#a1aaa5]" title={item.hint}>
                    {item.hint}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#e9e4d8] pt-3.5 text-[10.5px] text-[#7b8982]">
            <span className="flex items-center gap-1.5">
              <Droplet size={12} className="text-[#b4774c]" />
              {t('گروه خونی:')} {t(person.bloodType)}
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldAlert size={12} className="text-[#b4774c]" />
              {t(person.allergies)}
            </span>
            <span className="flex items-center gap-1.5">
              <FileText size={12} className="text-[#b4774c]" />
              {t('پوشش بیمه:')} {t(person.insurance)}
            </span>
            <span className="flex items-center gap-1.5">
              <Wind size={12} className="text-[#b4774c]" />
              {t(person.smoking)}
            </span>
            <button
              onClick={() => onNavigate('documents')}
              className="no-print ms-auto inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#15574c] hover:underline"
            >
              {t('مشاهده همه اسناد')}
              <ArrowUpLeft size={12} />
            </button>
          </div>
        </div>
      </Card>

      {/* ---------------- Stats ---------------- */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6 animate-rise">
        <StatCard label={t('مسائل فعال')} value={n(stats.activeProblems)} hint={t('شامل موارد تحت پیگیری')} icon={ClipboardList} tone="rose" />
        <StatCard label={t('رویدادهای ثبت‌شده')} value={n(stats.uniqueEvents)} hint={t('بر اساس تاریخ سند')} icon={CalendarDays} tone="teal" />
        <StatCard label={t('پنل‌های آزمایشگاهی')} value={n(stats.labPanels)} hint={t('خون، ادرار، ایمونولوژی')} icon={FlaskConical} tone="sky" />
        <StatCard label={t('مطالعات تصویربرداری')} value={n(stats.imaging)} hint={t('CT، DXA، سونوگرافی، OCT')} icon={ScanLine} tone="violet" />
        <StatCard label={t('بستری‌های ثبت‌شده')} value={n(stats.admissions)} hint={t('مسیح دانشوری — آبان ۱۴۰۵')} icon={BedDouble} tone="amber" />
        <StatCard label={t('پیگیری‌های پیشنهادی')} value={n(stats.followUps)} hint={t('بر اساس یافته‌های پرونده')} icon={Stethoscope} tone="emerald" />
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        {/* ---------------- Main column ---------------- */}
        <div className="space-y-5 xl:col-span-8">
          <Card className="animate-rise p-5 print-break">
            <SectionTitle
              icon={Sparkles}
              title={t('خلاصه وضعیت بالینی')}
              subtitle={t('جمع‌بندی یکپارچه از اسناد، آزمایش‌ها و تصویربرداری‌های موجود')}
              action={<Badge tone="teal">{t('بازبینی‌شده از منابع')}</Badge>}
            />
            <p className="mt-4 border-s-2 border-[#d9c6a9] ps-3 text-[12px] leading-7 text-[#495a53]">{t(clinicalSummary)}</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                { icon: Wind, title: 'کنترل آسم', text: 'اسپیرومتری طبیعی؛ پاسخ مرزی به متاکولین (−۱۹٫۶٪)', tone: 'teal' },
                { icon: ScanLine, title: 'ریوی و سینوس', text: 'برونشیت خفیف، سینوزیت مزمن با تشدید چپ', tone: 'sky' },
                { icon: Eye, title: 'چشم', text: 'شوانوم خوش‌خیم ملتحمه راست، پس از برداشت کامل', tone: 'indigo' },
                { icon: Microscope, title: 'عفونی', text: 'کلبسیلا پنومونیه؛ حساس به آمینوگلیکوزیدها', tone: 'rose' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-2.5 rounded-xl border border-[#ece7dc] bg-[#fbfaf6] p-2.5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-[#15574c] shadow-sm">
                    <item.icon size={13} strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold text-[#314840]">{t(item.title)}</p>
                    <p className="mt-0.5 text-[10.5px] leading-5 text-[#7d8983]">{t(item.text)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Problems */}
          <Card className="animate-rise overflow-hidden print-break">
            <div className="p-5 pb-3">
              <SectionTitle
                icon={ClipboardList}
                title={t('فهرست مسائل فعال')}
                subtitle={`${n(problems.length)} ${t('مسئله ثبت‌شده بر اساس شواهد پرونده')}`}
                action={
                  <Badge tone="rose" dot>
                    {n(problems.filter((p) => p.status === 'فعال').length)} {t('فعال')}
                  </Badge>
                }
              />
            </div>
            <div className="divide-y divide-[#eee9de] border-t border-[#eee9de]">
              {problems.slice(0, 6).map((p) => (
                <div key={p.id} className="group flex gap-3 px-5 py-3.5 transition hover:bg-[#fbfaf5]">
                  <span className={`mt-1 w-1 shrink-0 rounded-full ${severityMeta[p.severity].bar}`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[12px] font-semibold text-[#263c35]">{lang === 'fa' ? p.title : p.titleEn}</h3>
                      <Badge tone={statusTone[p.status]}>{t(p.status)}</Badge>
                      <span className="ms-auto flex items-center gap-1 text-[9.5px] text-[#a0aaa5]">
                        <CalendarDays size={10} />
                        {t('از تاریخ')} {jal(p.since)}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-[10.5px] leading-5 text-[#7d8983]">{t(p.detail)}</p>
                    <div className="mt-1.5">
                      <SourceChips ids={p.sourceIds} onOpen={onOpenDoc} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => onNavigate('timeline')}
              className="no-print flex w-full items-center justify-center gap-1.5 border-t border-[#eee9de] bg-[#faf8f2] py-3 text-[11px] font-semibold text-[#15574c] transition hover:bg-[#f4f0e6]"
            >
              {t('مشاهده سیر کامل بیماری')}
              <ChevronLeft size={13} className="rtl:block ltr:rotate-180" />
            </button>
          </Card>

          {/* Recent events */}
          <Card className="animate-rise p-5 print-break">
            <SectionTitle
              icon={CalendarDays}
              title={t('آخرین رویدادهای پرونده')}
              subtitle={t('مرتب‌شده بر اساس تاریخ سند')}
              action={
                <button onClick={() => onNavigate('timeline')} className="no-print flex items-center gap-1 text-[10.5px] font-semibold text-[#15574c] hover:underline">
                  {t('همه رویدادها')}
                  <ArrowUpLeft size={12} />
                </button>
              }
            />
            <div className="mt-4 space-y-0">
              {recent.map((event) => (
                <div key={event.id} className="relative flex gap-3 pb-4 last:pb-0">
                  <div className="flex flex-col items-center">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full border-2 border-white bg-[#15574c] ring-1 ring-[#15574c]/25" />
                    <span className="mt-1 w-px flex-1 bg-[#e4e8e1]" />
                  </div>
                  <div className="-mt-0.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={categoryTone(event.category)}>{t(event.category)}</Badge>
                      <span className="text-[10px] font-medium text-[#98a29c]">{jal(event.date)}</span>
                    </div>
                    <p className="mt-1.5 text-[12px] font-semibold text-[#2d423b]">{t(event.title)}</p>
                    <p className="mt-0.5 line-clamp-1 text-[10.5px] leading-5 text-[#7e8a84]">{t(event.summary)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* ---------------- Side column ---------------- */}
        <div className="space-y-5 xl:col-span-4">
          <Card className="animate-rise overflow-hidden print-break">
            <div className="flex items-center gap-2 border-b border-[#f0e3d7] bg-[#fdf7f1] px-4 py-3">
              <TriangleAlert size={15} className="text-[#b26b3c]" />
              <h2 className="text-[12.5px] font-bold text-[#704527]">{t('هشدارهای بالینی')}</h2>
              <span className="ms-auto rounded-full bg-[#f6e7d8] px-2 py-0.5 text-[9.5px] font-semibold text-[#a3663b]">
                {n(alerts.length)} {t('مورد')}
              </span>
            </div>
            <div className="divide-y divide-[#f1ede4]">
              {alerts.map((alert) => (
                <button
                  key={alert.title}
                  onClick={() => onOpenDoc(alert.docId)}
                  className="group flex w-full items-start gap-2.5 px-4 py-3 text-start transition hover:bg-[#fdfbf6]"
                >
                  <alert.icon size={15} className="mt-0.5 shrink-0 text-[#c07646]" />
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-semibold leading-5 text-[#4a382b]">{t(alert.title)}</p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] leading-5 text-[#97877a]">{t(alert.detail)}</p>
                  </div>
                  <ArrowUpLeft size={12} className="mt-1 shrink-0 text-[#c8bcae] transition group-hover:text-[#a06a42]" />
                </button>
              ))}
            </div>
          </Card>

          <Card className="animate-rise p-4 print-break">
            <SectionTitle icon={Gauge} title={t('شاخص‌های کلیدی')} subtitle={t('آخرین اندازه‌گیری‌های ثبت‌شده')} />
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {[
                { label: 'FEV1', value: '۲٫۵', unit: 'لیتر', note: '۸۶٪ پیش‌بینی', tone: 'teal' },
                { label: 'FVC', value: '۳٫۰', unit: 'لیتر', note: '۸۵٪ پیش‌بینی', tone: 'teal' },
                { label: 'SpO₂', value: '۹۵', unit: '٪', note: 'هوای اتاق', tone: 'sky' },
                { label: 'نبض', value: '۸۰', unit: 'ضربه/دقیقه', note: 'در زمان اسپیرومتری', tone: 'sky' },
                { label: 'Vit D', value: '۳۰', unit: 'ng/mL', note: 'ناکافی — مرزی', tone: 'amber' },
                { label: 'Ca', value: '۸٫۱', unit: 'mg/dL', note: 'کمی پایین', tone: 'amber' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-[#eae5d9] bg-[#faf9f4] px-3 py-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-latin text-[9.5px] font-semibold uppercase tracking-wider text-[#8f9a94]">{item.label}</span>
                    <span className={`h-1.5 w-1.5 rounded-full ${item.tone === 'teal' ? 'bg-teal-400' : item.tone === 'sky' ? 'bg-sky-400' : 'bg-amber-400'}`} />
                  </div>
                  <p className="mt-1.5 flex items-baseline gap-1">
                    <span className="text-[19px] font-bold leading-none text-[#21473e] tabular">{jal(item.value)}</span>
                    <span className="text-[9px] text-[#99a39e]">{item.unit === 'لیتر' ? t('لیتر') : item.unit === 'ضربه/دقیقه' ? t('ضربه/دقیقه') : item.unit === '٪' ? '%' : item.unit}</span>
                  </p>
                  <p className="mt-1 text-[9px] text-[#a3aca7]">{t(item.note)}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-xl border border-[#e6e1d4] bg-white p-3">
              <div className="flex items-center justify-between text-[10px] text-[#7d8a84]">
                <span>{t('نمایه توده بدنی')}</span>
                <span className="font-semibold text-[#9a6634]">۳۰٫۱</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eef0ea]">
                <div className="h-full w-[76%] rounded-full bg-gradient-to-l from-[#c07646] to-[#d9a173]" />
              </div>
              <div className="mt-1.5 flex justify-between text-[8.5px] text-[#a7b0ab]">
                <span>{t('طبیعی')}</span>
                <span>{t('اضافه‌وزن')}</span>
                <span className="font-semibold text-[#9a6634]">{t('چاقی درجه ۱')}</span>
              </div>
            </div>
          </Card>

          <Card className="animate-rise p-4 print-break">
            <SectionTitle icon={Stethoscope} title={t('اولویت‌های پیگیری')} subtitle={t('پیشنهادهای مبتنی بر یافته‌های پرونده')} />
            <div className="mt-3 space-y-2">
              {followUps.slice(0, 3).map((f) => (
                <div key={f.title} className="rounded-xl border border-[#eae5d9] bg-[#fbfaf6] p-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold text-[#31463f]">{t(f.title)}</p>
                    <PriorityBadge priority={f.priority} />
                  </div>
                  <p className="mt-1 text-[10px] leading-5 text-[#8b958f]">{t(f.specialty)}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => onNavigate('summary')}
              className="no-print mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#dfd9cc] bg-white py-2.5 text-[10.5px] font-semibold text-[#15574c] transition hover:bg-[#f7f4ec]"
            >
              {t('همه پیگیری‌ها و خلاصه')}
              <ChevronLeft size={12} className="rtl:block ltr:rotate-180" />
            </button>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onNavigate('labs')}
              className="no-print group rounded-2xl border border-[#e6e1d5] bg-white p-3.5 text-start card-shadow transition hover:-translate-y-0.5 hover:border-[#c3d4ca]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-teal-50 text-teal-800">
                <FlaskConical size={15} />
              </span>
              <p className="mt-2 text-[11px] font-semibold text-[#30453e]">{t('آزمایش‌ها')}</p>
              <p className="mt-0.5 text-[9.5px] text-[#98a29d]">
                {n(labPanels.length)} {t('پنل ثبت‌شده')}
              </p>
            </button>
            <button
              onClick={() => onNavigate('imaging')}
              className="no-print group rounded-2xl border border-[#e6e1d5] bg-white p-3.5 text-start card-shadow transition hover:-translate-y-0.5 hover:border-[#c3d4ca]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-sky-50 text-sky-800">
                <ScanLine size={15} />
              </span>
              <p className="mt-2 text-[11px] font-semibold text-[#30453e]">{t('تصویربرداری')}</p>
              <p className="mt-0.5 text-[9.5px] text-[#98a29d]">
                {n(imaging.length)} {t('مطالعه')}
              </p>
            </button>
            <button
              onClick={() => onNavigate('medications')}
              className="no-print group rounded-2xl border border-[#e6e1d5] bg-white p-3.5 text-start card-shadow transition hover:-translate-y-0.5 hover:border-[#c3d4ca]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-50 text-emerald-800">
                <Pill size={15} />
              </span>
              <p className="mt-2 text-[11px] font-semibold text-[#30453e]">{t('داروها')}</p>
              <p className="mt-0.5 text-[9.5px] text-[#98a29d]">
                {n(5)} {t('قلم ثبت‌شده')}
              </p>
            </button>
            <button
              onClick={() => onNavigate('documents')}
              className="no-print group rounded-2xl border border-[#e6e1d5] bg-white p-3.5 text-start card-shadow transition hover:-translate-y-0.5 hover:border-[#c3d4ca]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#f6eee3] text-[#a06a42]">
                <FileText size={15} />
              </span>
              <p className="mt-2 text-[11px] font-semibold text-[#30453e]">{t('اسناد اصلی')}</p>
              <p className="mt-0.5 text-[9.5px] text-[#98a29d]">
                {n(stats.documents)} {t('سند')}
              </p>
            </button>
          </div>

          {keyLabs && (
            <div className="rounded-xl border border-dashed border-[#d8d2c4] bg-white/60 p-3 text-[9.5px] leading-5 text-[#8d9892]">
              <span className="font-semibold text-[#61716a]">{t('یادآوری داده:')}</span> {t('بخشی از داده‌ها از نسخه‌های دست‌نویس بازخوانی شده است. موارد نیازمند تأیید در بخش خلاصه مشخص شده‌اند.')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
