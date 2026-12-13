import {
  CalendarCheck,
  ClipboardCheck,
  Database,
  FileText,
  Info,
  ListChecks,
  Printer,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TriangleAlert,
} from 'lucide-react';
import { clinicalSummary, dataQualityNotes, followUps, person, problems, stats, timeline } from '../data/record';
import { useLang } from '../i18n';
import { Badge, Card, DocumentThumb, PatientAvatar, PriorityBadge, SectionTitle, SourceChips } from './ui';

interface Props {
  onOpenDoc: (id: number) => void;
}

const severityLabel = { high: 'بالا', medium: 'متوسط', low: 'پایین' } as const;

export default function SummaryView({ onOpenDoc }: Props) {
  const { lang, t, n, jal } = useLang();
  return (
    <div className="space-y-5">
      <Card className="hero-wash animate-rise p-5 print-break">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#124d44] text-white">
                <Sparkles size={17} />
              </span>
              <h1 className="text-lg font-extrabold tracking-tight text-[#143b33]">{t('خلاصه بالینی و برنامه پیگیری')}</h1>
            </div>
            <p className="mt-2 max-w-2xl text-[11.5px] leading-6 text-[#73817b]">
              {t('جمع‌بندی یکپارچه پرونده برای مرور سریع بالینی و چاپ. برای اخذ نسخه کاغذی از دکمه چاپ استفاده کنید.')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 no-print">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#124d44] px-3.5 py-2.5 text-[11px] font-semibold text-white transition hover:bg-[#0c3b34]"
            >
              <Printer size={14} />
              {t('چاپ خلاصه پرونده')}
            </button>
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('تاریخ گزارش')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#3d5048]">{t('۲۲ آذر ۱۴۰۵')}</p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="animate-rise overflow-hidden print-break">
        {/* letterhead */}
        <div className="border-b-2 border-[#15574c] bg-white px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <PatientAvatar className="h-12 w-12 rounded-xl" textClass="text-[15px]" />
              <div>
                <p className="text-[10px] font-medium tracking-wide text-[#8b968f]">{t('پرونده پزشکی جامع — خلاصه بالینی')}</p>
                <h2 className="mt-0.5 text-[17px] font-extrabold text-[#163d34]">{lang === 'fa' ? person.name : person.nameEn}</h2>
                <p className="mt-0.5 font-latin text-[9px] uppercase tracking-[0.15em] text-[#a0aaa5]" dir="ltr">
                  {lang === 'fa' ? person.nameEn : person.name}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-[9.5px]">
              <div>
                <span className="text-[#9aa5a0]">{t('کد ملی')}: </span>
                <span className="font-semibold text-[#3c5048]">{jal(person.nationalId)}</span>
              </div>
              <div>
                <span className="text-[#9aa5a0]">{t('شماره پرونده:')} </span>
                <span className="font-semibold text-[#3c5048]">{jal(person.fileNumber)}</span>
              </div>
              <div>
                <span className="text-[#9aa5a0]">{t('تاریخ تولد')}: </span>
                <span className="font-semibold text-[#3c5048]">{jal(person.dob)}</span>
              </div>
              <div>
                <span className="text-[#9aa5a0]">{t('سن:')} </span>
                <span className="font-semibold text-[#3c5048]">{t(person.ageAtLastVisit)}</span>
              </div>
              <div>
                <span className="text-[#9aa5a0]">{t('قد / وزن:')} </span>
                <span className="font-semibold text-[#3c5048]">162 cm / 79 kg</span>
              </div>
              <div>
                <span className="text-[#9aa5a0]">BMI: </span>
                <span className="font-semibold text-[#3c5048]">30.1</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-0 md:grid-cols-[1fr_270px]">
          <div className="space-y-5 p-5 sm:p-7">
            <section>
              <h3 className="flex items-center gap-2 border-b border-[#eee9de] pb-2 text-[12px] font-bold text-[#28433a]">
                <Stethoscope size={14} className="text-[#15574c]" />
                {t('خلاصه شرح حال')}
              </h3>
              <p className="mt-2.5 text-justify text-[11px] leading-7 text-[#4c5e56]">{t(clinicalSummary)}</p>
            </section>

            <section>
              <h3 className="flex items-center gap-2 border-b border-[#eee9de] pb-2 text-[12px] font-bold text-[#28433a]">
                <ListChecks size={14} className="text-[#15574c]" />
                {t('فهرست مسائل (Problem List)')}
              </h3>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-start">
                  <thead>
                    <tr className="bg-[#f7f5ee]">
                      {['مسئله بالینی', 'وضعیت', 'شدت', 'از تاریخ'].map((h) => (
                        <th key={h} className="border border-[#e9e4d8] px-2.5 py-1.5 text-[9px] font-semibold text-[#7d8a84]">
                          {t(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {problems.map((p) => (
                      <tr key={p.id} className="align-top">
                        <td className="border border-[#eee9de] px-2.5 py-2">
                          <p className="text-[10px] font-semibold leading-5 text-[#374b43]">{lang === 'fa' ? p.title : p.titleEn}</p>
                          <p className="mt-0.5 text-[8.5px] leading-4 text-[#9aa49f]">{lang === 'fa' ? p.titleEn : p.title}</p>
                        </td>
                        <td className="border border-[#eee9de] px-2.5 py-2 text-[9.5px] text-[#5d6e66]">{t(p.status)}</td>
                        <td className="border border-[#eee9de] px-2.5 py-2 text-[9.5px] text-[#5d6e66]">{t(severityLabel[p.severity])}</td>
                        <td className="border border-[#eee9de] px-2.5 py-2 text-[9.5px] tabular text-[#5d6e66]">{jal(p.since)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h3 className="flex items-center gap-2 border-b border-[#eee9de] pb-2 text-[12px] font-bold text-[#28433a]">
                <ClipboardCheck size={14} className="text-[#15574c]" />
                {t('نتایج کلیدی پاراکلینیک')}
              </h3>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {[
                  { title: 'اسپیرومتری', value: 'FEV1 2.5 L (86%) / FVC 3.0 L (85%)', note: 'الگوی طبیعی — ۱۴۰۵/۰۹/۱۵' },
                  { title: 'متاکولین', value: 'FEV1 drop: −19.6%', note: 'منفی مرزی (آستانه ۲۰٪)' },
                  { title: 'HRCT ریه', value: 'Bronchial wall thickening', note: 'برونشیت خفیف؛ بدون توده ریوی' },
                  { title: 'CT سینوس', value: 'Chronic sinusitis', note: 'تشدید در ماگزیلاری چپ؛ انسداد OMC' },
                  { title: 'پاتولوژی', value: 'Schwannoma — benign', note: 'توده ملتحمه راست، میتوز غیرفعال' },
                  { title: 'DXA', value: 'T-score: Hip −0.5 / Spine 0.1', note: 'تراکم استخوان طبیعی' },
                  { title: 'HLA-B27', value: 'Negative', note: 'سایر HLA-B alleles: منفی' },
                  { title: 'ادرار', value: 'Klebsiella pneumoniae', note: 'حساس: آمیکاسین، جنتامایسین' },
                ].map((item) => (
                  <div key={item.title} className="rounded-lg border border-[#eae5d9] bg-[#fbfaf6] px-3 py-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-semibold text-[#3e534a]">{t(item.title)}</p>
                    </div>
                    <p className="mt-0.5 font-latin text-[9.5px] text-[#5e7168]" dir="ltr">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-[8.5px] leading-4 text-[#9aa49f]">{t(item.note)}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="flex items-center gap-2 border-b border-[#eee9de] pb-2 text-[12px] font-bold text-[#28433a]">
                <CalendarCheck size={14} className="text-[#15574c]" />
                {t('برنامه و توصیه‌های پیگیری')}
              </h3>
              <div className="mt-2.5 space-y-2">
                {followUps.map((f) => (
                  <div key={f.title} className="flex items-start gap-2 rounded-lg border border-[#eee9de] px-3 py-2">
                    <PriorityBadge priority={f.priority} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold text-[#3b5048]">{t(f.title)}</p>
                      <p className="mt-0.5 text-[9px] leading-5 text-[#8b968f]">{t(f.detail)}</p>
                    </div>
                    <span className="hidden shrink-0 text-[8.5px] text-[#a1aaa5] sm:block">{t(f.specialty)}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="flex items-center gap-2 border-b border-[#eee9de] pb-2 text-[12px] font-bold text-[#28433a]">
                <Database size={14} className="text-[#15574c]" />
                {t('یادداشت شفافیت داده')}
              </h3>
              <ul className="mt-2 space-y-1.5">
                {dataQualityNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2 text-[9px] leading-5 text-[#87938d]">
                    <Info size={10} className="mt-1 shrink-0 text-[#a7b0ab]" />
                    {t(note)}
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eee9de] pt-3">
              <div className="text-[8.5px] leading-5 text-[#a1aaa5]">
                {t('این خلاصه از')} {n(stats.documents)} {t('سند تصویری پرونده استخراج شده و جایگزین قضاوت بالینی پزشک معالج نیست.')}
                <br />
                {t('تهیه‌شده در تاریخ ۱۴۰۵/۰۹/۲۲ — پرونده شخصی بیمار.')}
              </div>
              <div className="rounded-lg border border-[#dbe4dd] bg-[#f4f9f5] px-3 py-2 text-center">
                <ShieldCheck size={14} className="mx-auto text-[#15574c]" />
                <p className="mt-1 text-[8.5px] font-semibold text-[#15574c]">{t('بازبینی‌شده با اسناد اصلی')}</p>
              </div>
            </div>
          </div>

          <aside className="border-t border-[#eee9de] bg-[#faf8f2] p-4 md:border-s md:border-t-0">
            <SectionTitle icon={TriangleAlert} title={t('نکات حساس')} />
            <div className="mt-3 space-y-2">
              {[
                { title: 'ضایعه پستان چپ', text: 'ارزیابی فوری تصویربرداری/مشاوره', tone: 'rose' as const },
                { title: 'کلبسیلا مقاوم', text: 'تطبیق آنتی‌بیوتیک با آنتی‌بیوگرام', tone: 'amber' as const },
                { title: 'سقط اخیر', text: 'پیگیری زنان و مشاوره بارداری', tone: 'amber' as const },
                { title: 'آسم', text: 'اکشن‌پلن و پیگیری ریه', tone: 'teal' as const },
              ].map((item) => (
                <div key={item.title} className="rounded-lg border border-[#e9e1d4] bg-white px-2.5 py-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[9.5px] font-semibold text-[#46594f]">{t(item.title)}</p>
                    <Badge tone={item.tone}>{item.tone === 'rose' ? t('مهم') : t('پیگیری')}</Badge>
                  </div>
                  <p className="mt-0.5 text-[8.5px] text-[#959f9a]">{t(item.text)}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-[#e9e4d8] pt-3">
              <p className="text-[9px] font-semibold text-[#6d7b74]">{t('شاخص‌های پرونده')}</p>
              <div className="mt-2 space-y-1.5 text-[9px] text-[#8b968f]">
                {[
                  ['رویدادهای ثبت‌شده', stats.uniqueEvents],
                  ['پنل آزمایشگاهی', stats.labPanels],
                  ['مطالعات تصویربرداری', stats.imaging],
                  ['پیگیری پیشنهادی', stats.followUps],
                ].map(([label, value]) => (
                  <div key={label as string} className="flex items-center justify-between border-b border-dashed border-[#e6e1d5] pb-1.5">
                    <span>{t(label as string)}</span>
                    <span className="font-bold text-[#3f554b]">{n(value as number)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-1.5">
              {[17, 14, 22, 1].map((id) => (
                <DocumentThumb key={id} id={id} onOpen={onOpenDoc} ratio="aspect-square" />
              ))}
            </div>

            <button
              onClick={() => window.print()}
              className="no-print mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#dfd9cc] bg-white py-2 text-[10px] font-semibold text-[#15574c] transition hover:bg-[#f6f2e9]"
            >
              <Printer size={12} />
              {t('چاپ این خلاصه')}
            </button>
          </aside>
        </div>
      </Card>

      <Card className="animate-rise p-4 print-break">
        <SectionTitle icon={FileText} title={t('آخرین به‌روزرسانی‌ها')} subtitle={t('سه سند پایانی پرونده')} />
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {timeline.slice(0, 3).map((event) => (
            <div key={event.id} className="rounded-xl border border-[#eae5d9] bg-[#fbfaf6] p-3">
              <p className="text-[9px] text-[#a1aaa5]">{jal(event.date)}</p>
              <p className="mt-1 text-[10.5px] font-semibold leading-5 text-[#41554c]">{t(event.title)}</p>
              <div className="mt-2">
                <SourceChips ids={event.sourceIds.slice(0, 2)} onOpen={onOpenDoc} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
