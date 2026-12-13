import { AlertCircle, CalendarDays, ClipboardList, FileText, Pill, ShieldCheck, Stethoscope, Syringe } from 'lucide-react';
import { medications, medicationNotes } from '../data/record';
import { useLang } from '../i18n';
import { Badge, Card, DocumentThumb, SectionTitle, SourceChips, type Tone } from './ui';

interface Props {
  onOpenDoc: (id: number) => void;
}

const statusTone: Record<string, Tone> = {
  جاری: 'teal',
  'دوره بستری': 'amber',
  'مكمل': 'violet',
  'نیازمند تأیید': 'rose',
};

export default function MedicationsView({ onOpenDoc }: Props) {
  const { t, n } = useLang();
  return (
    <div className="space-y-5">
      <Card className="hero-wash animate-rise p-5 print-break">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#124d44] text-white">
                <Pill size={17} />
              </span>
              <h1 className="text-lg font-extrabold tracking-tight text-[#143b33]">{t('دارو و برنامه درمانی')}</h1>
            </div>
            <p className="mt-2 max-w-xl text-[11.5px] leading-6 text-[#73817b]">
              {t('داروهای بازسازی‌شده از نسخه‌ها، فرم ترخیص و خلاصه بستری. موارد ناخوانا با برچسب «نیازمند تأیید» مشخص شده‌اند.')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('اقلام دارویی')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#3d5048]">
                {n(medications.length)} {t('قلم')}
              </p>
            </div>
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('حساسیت ثبت‌شده')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#3d5048]">{t('گزارش نشده')}</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 xl:grid-cols-12">
        <div className="space-y-3 xl:col-span-8">
          {medications.map((med) => (
            <Card key={med.name} className="animate-rise p-4 print-break">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#e0e8e2] bg-[#f3f8f4] text-[#15574c]">
                    <Pill size={15} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h2 className="text-[12px] font-bold leading-6 text-[#293f37]">{t(med.name)}</h2>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <Badge tone={statusTone[med.status]} dot>
                        {t(med.status)}
                      </Badge>
                      <Badge tone="slate">{t(med.route)}</Badge>
                      <Badge tone="cream">{t(med.dose)}</Badge>
                    </div>
                  </div>
                </div>
                <span className="hidden rounded-lg border border-[#ece7dc] bg-[#fbfaf6] px-2 py-1 text-[9px] text-[#8d9993] sm:block">
                  {t(med.frequency)}
                </span>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div className="rounded-lg border border-[#ede8dd] bg-[#fbfaf6] px-3 py-2">
                  <p className="text-[9px] text-[#a1aaa5]">{t('اندیکاسیون')}</p>
                  <p className="mt-0.5 text-[10.5px] leading-5 text-[#51645b]">{t(med.purpose)}</p>
                </div>
                <div className="rounded-lg border border-[#ede8dd] bg-[#fbfaf6] px-3 py-2">
                  <p className="text-[9px] text-[#a1aaa5]">{t('نحوه مصرف')}</p>
                  <p className="mt-0.5 text-[10.5px] leading-5 text-[#51645b]">
                    {t(med.frequency)} · {t(med.route)}
                  </p>
                </div>
              </div>
              {med.note && (
                <div className="mt-2 flex items-start gap-1.5 rounded-lg bg-[#fdf8f2] px-3 py-2 text-[9.5px] leading-5 text-[#99724f]">
                  <AlertCircle size={11} className="mt-0.5 shrink-0" />
                  {t(med.note)}
                </div>
              )}
              <div className="mt-2.5">
                <SourceChips ids={med.sourceIds} onOpen={onOpenDoc} />
              </div>
            </Card>
          ))}
        </div>

        <div className="space-y-4 xl:col-span-4">
          <Card className="animate-rise overflow-hidden print-break">
            <div className="flex items-center gap-2 border-b border-[#f0e3d7] bg-[#fdf7f1] px-4 py-3">
              <ShieldCheck size={15} className="text-[#b26b3c]" />
              <h2 className="text-[12px] font-bold text-[#704527]">{t('ایمنی دارویی')}</h2>
            </div>
            <div className="space-y-2.5 p-4">
              <div className="flex items-center justify-between rounded-lg border border-[#eae5d9] bg-white px-3 py-2 text-[10px]">
                <span className="text-[#7d8a84]">{t('حساسیت دارویی')}</span>
                <span className="font-semibold text-[#43564e]">{t('ثبت‌نشده')}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-[#eae5d9] bg-white px-3 py-2 text-[10px]">
                <span className="text-[#7d8a84]">{t('بیماری کلیوی')}</span>
                <span className="font-semibold text-[#43564e]">{t('Cr 0.9 — طبیعی')}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-[#eae5d9] bg-white px-3 py-2 text-[10px]">
                <span className="text-[#7d8a84]">{t('آنتی‌بیوگرام')}</span>
                <span className="font-semibold text-[#a05a33]">{t('نیازمند تطبیق')}</span>
              </div>
              {medicationNotes.map((note) => (
                <p key={note} className="text-[9.5px] leading-5 text-[#8b968f]">
                  {t(note)}
                </p>
              ))}
            </div>
          </Card>

          <Card className="animate-rise p-4 print-break">
            <SectionTitle icon={ClipboardList} title={t('سیر درمان')} subtitle={t('از نسخه تا بستری')} />
            <div className="mt-3 space-y-0">
              {[
                { date: 'خرداد ۱۴۰۵', title: 'درمان آسم و بررسی آزمایشگاهی', text: 'پنل ایمونولوژی، HLA-B27 و ویتامین D', icon: Stethoscope },
                { date: 'تیر ۱۴۰۵', title: 'نسخه و آموزش ترخیص', text: 'فرم آموزش بیمار و داروهای دست‌نویس', icon: FileText },
                { date: 'مهر ۱۴۰۵', title: 'اکسیزیون توده ملتحمه', text: 'پیگیری پاتولوژی و بهبودی محل عمل', icon: Syringe },
                { date: 'آبان ۱۴۰۵', title: 'درمان آنتی‌بیوتیکی هدفمند', text: 'بر اساس کشت کلبسیلا در بستری ریه', icon: Pill },
                { date: 'آذر ۱۴۰۵', title: 'پیگیری آسم و اسپیرومتری', text: 'ادامه درمان نگهدارنده و پیگیری ریه', icon: CalendarDays },
              ].map((step, index) => (
                <div key={step.title} className="relative flex gap-2.5 pb-3 last:pb-0">
                  <div className="flex flex-col items-center">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[#d8e3da] bg-[#f3f8f4] text-[#15574c]">
                      <step.icon size={11} />
                    </span>
                    {index < 4 && <span className="mt-1 w-px flex-1 bg-[#e4e8e1]" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[9px] text-[#a1aaa5]">{t(step.date)}</p>
                    <p className="mt-0.5 text-[10.5px] font-semibold leading-5 text-[#3f534b]">{t(step.title)}</p>
                    <p className="text-[9.5px] leading-5 text-[#8e9a94]">{t(step.text)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="animate-rise p-4 print-break">
            <SectionTitle icon={FileText} title={t('نسخه‌های موجود')} subtitle={t('برای مشاهده متن کامل سند کلیک کنید')} />
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[23, 25, 27].map((id) => (
                <DocumentThumb key={id} id={id} onOpen={onOpenDoc} ratio="aspect-[4/5]" />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
