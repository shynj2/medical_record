import { useState } from 'react';
import { CalendarDays, ChevronDown, ChevronUp, Eye, FileImage, ScanLine, Stethoscope } from 'lucide-react';
import { imaging } from '../data/record';
import { useLang } from '../i18n';
import { Badge, Card, DocumentThumb, EmptyState, SectionTitle, SourceChips } from './ui';

interface Props {
  onOpenDoc: (id: number) => void;
}

const tags = ['همه', 'ریه', 'سینوس', 'استخوان', 'شکم', 'چشم', 'پستان'] as const;

const tagTone = {
  ریه: 'teal',
  سینوس: 'sky',
  استخوان: 'violet',
  شکم: 'amber',
  چشم: 'indigo',
  پستان: 'rose',
} as const;

export default function ImagingView({ onOpenDoc }: Props) {
  const { t, n, jal, greg } = useLang();
  const [tag, setTag] = useState<(typeof tags)[number]>('همه');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = tag === 'همه' ? imaging : imaging.filter((study) => study.tag === tag);

  return (
    <div className="space-y-5">
      <Card className="hero-wash animate-rise p-5 print-break">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#124d44] text-white">
                <ScanLine size={17} />
              </span>
              <h1 className="text-lg font-extrabold tracking-tight text-[#143b33]">{t('تصویربرداری و گزارش‌های پاراکلینیک')}</h1>
            </div>
            <p className="mt-2 max-w-2xl text-[11.5px] leading-6 text-[#73817b]">
              {t('گزارش‌های CT، HRCT، سونوگرافی، سنجش تراکم استخوان و OCT — همراه با یافته‌های اصلی و تصویر سند.')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('مطالعات ثبت‌شده')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#3d5048]">
                {n(imaging.length)} {t('مطالعه')}
              </p>
            </div>
            <div className="rounded-xl border border-[#e6e1d4] bg-white/70 px-3.5 py-2">
              <p className="text-[9.5px] text-[#98a29d]">{t('مراکز')}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#3d5048]">{t('توسکا · فیروزگر · طالقانی')}</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            title: 'ریه و راه هوایی',
            text: 'ضخیم‌شدن دیواره برونش‌ها و برونشیت خفیف؛ بدون توده یا افیوژن پلور.',
            icon: ScanLine,
            tone: 'teal',
          },
          {
            title: 'سینوس‌های پارانازال',
            text: 'سینوزیت مزمن با تشدید التهابی سمت چپ و انسداد OMC دوطرفه.',
            icon: FileImage,
            tone: 'sky',
          },
          {
            title: 'استخوان و لگن',
            text: 'تراکم استخوان طبیعی (T-score هیپ −۰٫۵)؛ سونوگرافی شکم و لگن نرمال.',
            icon: Stethoscope,
            tone: 'violet',
          },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-[#e6e1d5] bg-white p-4 card-shadow">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#f2f7f3] text-[#15574c]">
                <item.icon size={13} />
              </span>
              <p className="text-[11px] font-semibold text-[#30483f]">{t(item.title)}</p>
            </div>
            <p className="mt-2 text-[10px] leading-5 text-[#8a958f]">{t(item.text)}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5 no-print">
        {tags.map((item) => (
          <button
            key={item}
            onClick={() => setTag(item)}
            className={`rounded-full border px-3 py-1.5 text-[10.5px] font-medium transition ${
              tag === item
                ? 'border-[#124d44] bg-[#124d44] text-white'
                : 'border-[#e4dfd3] bg-white text-[#6f7c76] hover:bg-[#f7f4ec]'
            }`}
          >
            {t(item)}
          </button>
        ))}
      </div>

      {filtered.length === 0 && <EmptyState text={t('مطالعه‌ای در این دسته ثبت نشده است.')} />}

      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.map((study) => {
          const isOpen = expanded === study.id;
          return (
            <Card key={study.id} className="animate-rise overflow-hidden print-break">
              <div className="flex items-start justify-between gap-3 border-b border-[#eee9de] bg-[#fdfcf8] px-4 py-3.5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone={tagTone[study.tag]} dot>
                      {t(study.tag)}
                    </Badge>
                    <span className="font-latin text-[9px] font-medium uppercase tracking-wider text-[#9aa5a0]" dir="ltr">
                      {study.modality}
                    </span>
                  </div>
                  <h2 className="mt-2 text-[12.5px] font-bold leading-6 text-[#263e36]">{t(study.title)}</h2>
                  <p className="mt-1 text-[9.5px] text-[#8d9993]">{t(study.center)}</p>
                </div>
                {study.images?.[0] && (
                  <div className="w-[82px] shrink-0">
                    <DocumentThumb id={study.images[0]} onOpen={onOpenDoc} ratio="aspect-[4/5]" />
                  </div>
                )}
              </div>

              <div className="px-4 py-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[9.5px] text-[#8b968f]">
                  <span className="flex items-center gap-1">
                    <CalendarDays size={10} />
                    {jal(study.date)} — {greg(study.gregorian)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Stethoscope size={10} />
                    {t(study.orderedBy)}
                  </span>
                </div>

                <div className="mt-3">
                  <p className="text-[9.5px] font-semibold uppercase tracking-wider text-[#a1aaa5]">{t('یافته‌ها')}</p>
                  <ul className="mt-1.5 space-y-1.5">
                    {(isOpen ? study.findings : study.findings.slice(0, 3)).map((finding) => (
                      <li key={finding} className="flex items-start gap-2 text-[10.5px] leading-6 text-[#5f7068]">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8fa99d]" />
                        {t(finding)}
                      </li>
                    ))}
                  </ul>
                  {study.findings.length > 3 && (
                    <button
                      onClick={() => setExpanded(isOpen ? null : study.id)}
                      className="no-print mt-1.5 flex items-center gap-1 text-[9.5px] font-medium text-[#15574c] hover:underline"
                    >
                      {isOpen ? t('نمایش کمتر') : `${n(study.findings.length - 3)} ${t('یافته دیگر')}`}
                      {isOpen ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                    </button>
                  )}
                </div>

                <div className="mt-3 rounded-xl border-s-2 border-[#c07646]/50 bg-[#fbf4ec] px-3 py-2">
                  <p className="text-[9px] font-semibold text-[#a0693f]">{t('تفسیر / جمع‌بندی')}</p>
                  <p className="mt-0.5 text-[10.5px] leading-6 text-[#735b47]">{t(study.impression)}</p>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1ede4] pt-2.5">
                  <SourceChips ids={study.sourceIds} onOpen={onOpenDoc} />
                  <div className="flex gap-1">
                    {study.images?.slice(0, 4).map((id) => (
                      <button
                        key={id}
                        onClick={() => onOpenDoc(id)}
                        className="flex items-center gap-1 rounded-md border border-[#e5e0d4] bg-white px-1.5 py-1 text-[8.5px] text-[#77857e] transition hover:border-[#b9cfc2] hover:text-[#15574c]"
                      >
                        <Eye size={9} />
                        {t('تصویر')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="animate-rise p-4 print-break">
        <SectionTitle
          icon={FileImage}
          title={t('اصول خواندن این بخش')}
          subtitle={t('یافته‌های تصویربرداری باید در بستر علائم بالینی تفسیر شوند و جایگزین معاینه پزشک نیستند.')}
        />
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            'ضایعه پستان چپ در HRCT یک یافته اتفاقی است و نیازمند تصویربرداری اختصاصی پستان است.',
            'گزارش OCT در اسناد فاقد تفسیر مکتوب چشم‌پزشک است؛ تصویر ثبت‌شده است.',
            'بر اساس گزارش DXA، تراکم استخوان طبیعی و ریسک شکستگی افزایش نیافته است.',
            'تنگی راه هوایی در سطح اوروفارنکس ناشی از بزرگی لوزه‌های زبانی گزارش شده است.',
          ].map((text) => (
            <div key={text} className="rounded-xl border border-[#eae5d9] bg-[#fbfaf6] p-2.5 text-[10px] leading-5 text-[#7c8982]">
              {t(text)}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
