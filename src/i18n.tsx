import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'fa' | 'en';

const faDigits = '۰۱۲۳۴۵۶۷۸۹';

export function trDigits(s: string): string {
  return s.replace(/[۰-۹]/g, (d) => String(faDigits.indexOf(d))).replace(/٫/g, '.').replace(/٬/g, ',');
}

const jMonths: Record<string, string> = {
  فروردین: 'Farvardin',
  اردیبهشت: 'Ordibehesht',
  خرداد: 'Khordad',
  تیر: 'Tir',
  مرداد: 'Mordad',
  شهریور: 'Shahrivar',
  مهر: 'Mehr',
  آبان: 'Aban',
  آذر: 'Azar',
  دی: 'Dey',
  بهمن: 'Bahman',
  اسفند: 'Esfand',
};

const gMonths: Record<string, string> = {
  ژانویه: 'January',
  فوریه: 'February',
  مارس: 'March',
  آوریل: 'April',
  مه: 'May',
  ژوئن: 'June',
  ژوئیه: 'July',
  اوت: 'August',
  سپتامبر: 'September',
  اکتبر: 'October',
  نوامبر: 'November',
  دسامبر: 'December',
};

export const dict: Record<string, string> = {
  /* ---- chrome / sidebar ---- */
  'پرونده سلامت': 'Health Record',
  'مرکز پایش و مرور بالینی': 'Clinical Monitoring & Review',
  'بستن منو': 'Close menu',
  بستن: 'Close',
  'باز کردن منو': 'Open menu',
  فعال: 'Active',
  'مرور پرونده': 'Record Overview',
  'داده‌های بالینی': 'Clinical Data',
  اسناد: 'Documents',
  'داشبورد بالینی': 'Clinical Dashboard',
  'سیر زمانی': 'Timeline',
  'خلاصه و پیگیری': 'Summary & Follow-up',
  'آزمایش‌ها': 'Lab Tests',
  تصویربرداری: 'Imaging',
  'دارو و درمان': 'Medications',
  'آرشیو اسناد اصلی': 'Original Documents Archive',
  'سیر زمانی پرونده': 'Record Timeline',
  'آزمایش‌های تشخیصی': 'Diagnostic Tests',
  'آرشیو اسناد': 'Documents Archive',
  'دارو و برنامه درمانی': 'Medications & Treatment Plan',
  'خلاصه بالینی و برنامه پیگیری': 'Clinical Summary & Follow-up Plan',
  'داده‌های این پرونده': 'About this record',
  'از': 'From',
  'سند تصویری استخراج شده و موارد نیازمند بازبینی مشخص شده‌اند.':
    'image documents were extracted; items needing review are flagged.',
  'مشاهده اسناد اصلی': 'View original documents',
  'نسخه پرونده ۱٫۰': 'Record v1.0',
  'آذر ۱۴۰۵': 'Azar 1405 (Dec 2026)',
  'پرونده پزشکی': 'Medical Record',
  'جستجوی سند': 'Search documents',
  'خلاصه پرونده': 'Record Summary',
  چاپ: 'Print',
  'جستجو در عنوان، مرکز، تاریخ یا دسته سند...': 'Search title, center, date or category…',
  'سندی مطابق جستجو نیست.': 'No document matches your search.',
  'پرونده': 'File',
  'سند یکتا': 'unique documents',
  'پرونده سلامت شخصی — ساخته‌شده از اسناد بالینی شقایق میرخانی':
    'Personal health record — built from the clinical documents of Shaghayegh Mirkhani',
  'این پرونده جایگزین مشاوره پزشک نیست.': 'This record does not replace medical advice.',
  'تغییر زبان': 'Change language',
  'English': 'فارسی',

  /* ---- document modal ---- */
  'تاریخ سند': 'Document date',
  'تاریخ میلادی': 'Gregorian date',
  'مرکز / منبع': 'Center / source',
  بیمار: 'Patient',
  'مشاهده فایل کامل': 'View full file',
  دانلود: 'Download',
  'سند قبلی': 'Previous doc',
  'سند بعدی': 'Next doc',
  'اسناد مرتبط / همه اسناد': 'Related / all documents',
  'کوچک‌نمایی': 'Zoom out',
  'بزرگ‌نمایی': 'Zoom in',
  چرخش: 'Rotate',
  بازنشانی: 'Reset',

  /* ---- ui.tsx ---- */
  طبیعی: 'Normal',
  بالا: 'High',
  پایین: 'Low',
  مرزی: 'Borderline',
  مثبت: 'Positive',
  منفی: 'Negative',
  'اسناد منبع': 'Source docs',
  سند: 'Doc',
  فوری: 'Urgent',
  'کوتاه‌مدت': 'Short-term',
  'دوره‌ای': 'Periodic',

  /* ---- categories / filters ---- */
  آزمایش: 'Lab',
  ویزیت: 'Visit',
  بستری: 'Hospitalization',
  اقدام: 'Procedure',
  پاتولوژی: 'Pathology',
  دارو: 'Medication',
  سایر: 'Other',
  همه: 'All',

  /* ---- problem / medication statuses ---- */
  'تحت پیگیری': 'Under follow-up',
  'حل‌شده': 'Resolved',
  'خوش‌خیم': 'Benign',
  جاری: 'Current',
  'دوره بستری': 'During hospitalization',
  مكمل: 'Supplement',
  'نیازمند تأیید': 'Needs verification',

  /* ---- imaging tags ---- */
  ریه: 'Lung',
  سینوس: 'Sinus',
  استخوان: 'Bone',
  شکم: 'Abdomen',
  چشم: 'Eye',
  پستان: 'Breast',

  /* ---- person ---- */
  زن: 'Female',
  متأهل: 'Married',
  تهران: 'Tehran',
  'ثبت‌نشده': 'Not recorded',
  'حساسیت دارویی ثبت‌نشده': 'No drug allergies recorded',
  'تأمین اجتماعی — عادی': 'Social Security — Standard',
  غیرسیگاری: 'Non-smoker',
  '۱۶۲ سانتی‌متر': '162 cm',
  '۷۹ کیلوگرم': '79 kg',
  '۳۰٫۱ (چاقی درجه یک)': '30.1 (Class I obesity)',
  '۳۲ سال': '32 years',
  '۱۴ مه ۱۹۹۴': '14 May 1994',
  '۱۷ آذر ۱۴۰۵': '17 Azar 1405',
  '۰۹۱۲••••۰۲۱': '0912••••021',
  '۰۰۱۳۷۳۱۲۳۲': '0013731232',
  '۰۴–۵۷۳۶۱': '04–57361',
  '۰۰۲۰۳۶': '002036',
  'تاریخ تولد': 'Date of birth',
  'سن / جنسیت': 'Age / sex',
  'کد ملی': 'National ID',
  قد: 'Height',
  وزن: 'Weight',
  'تماس / شهر': 'Phone / city',
  'گروه خونی:': 'Blood type:',
  'پوشش بیمه:': 'Insurance:',
  'مشاهده همه اسناد': 'View all documents',
  'ثبت در اسپیرومتری': 'Recorded in spirometry',
  'پرونده فعال': 'Active record',
  'آخرین به‌روزرسانی:': 'Last updated:',

  /* ---- dashboard ---- */
  'ساخته‌شده از': 'Built from',
  'سند اصلی': 'source documents',
  'خلاصه بالینی': 'Clinical summary',
  'آسم / AWD': 'Asthma / AWD',
  'سینوزیت مزمن': 'Chronic sinusitis',
  'شوانوم ملتحمه — پس از اکسیزیون': 'Conjunctival schwannoma — excised',
  'عفونت ادراری اخیر': 'Recent UTI',
  'مسائل فعال': 'Active problems',
  'شامل موارد تحت پیگیری': 'Including items under follow-up',
  'رویدادهای ثبت‌شده': 'Recorded events',
  'بر اساس تاریخ سند': 'Ordered by document date',
  'پنل‌های آزمایشگاهی': 'Lab panels',
  'خون، ادرار، ایمونولوژی': 'Blood, urine, immunology',
  'مطالعات تصویربرداری': 'Imaging studies',
  'CT، DXA، سونوگرافی، OCT': 'CT, DXA, ultrasound, OCT',
  'بستری‌های ثبت‌شده': 'Hospitalizations',
  'مسیح دانشوری — آبان ۱۴۰۵': 'Masih Daneshvari — Aban 1405',
  'پیگیری‌های پیشنهادی': 'Suggested follow-ups',
  'بر اساس یافته‌های پرونده': 'Based on record findings',
  'خلاصه وضعیت بالینی': 'Clinical status summary',
  'جمع‌بندی یکپارچه از اسناد، آزمایش‌ها و تصویربرداری‌های موجود':
    'Integrated summary of available documents, labs and imaging',
  'بازبینی‌شده از منابع': 'Reviewed against sources',
  'کنترل آسم': 'Asthma control',
  'اسپیرومتری طبیعی؛ پاسخ مرزی به متاکولین (−۱۹٫۶٪)':
    'Normal spirometry; borderline methacholine response (−19.6%)',
  'ریوی و سینوس': 'Lung & sinus',
  'برونشیت خفیف، سینوزیت مزمن با تشدید چپ': 'Mild bronchitis, chronic sinusitis with left flare',
  'شوانوم خوش‌خیم ملتحمه راست، پس از برداشت کامل': 'Benign right conjunctival schwannoma, fully excised',
  عفونی: 'Infectious',
  'کلبسیلا پنومونیه؛ حساس به آمینوگلیکوزیدها': 'Klebsiella pneumoniae; aminoglycoside-sensitive',
  'فهرست مسائل فعال': 'Active problem list',
  'مسئله ثبت‌شده بر اساس شواهد پرونده': 'problems documented from record evidence',
  'مشاهده سیر کامل بیماری': 'View full disease course',
  'آخرین رویدادهای پرونده': 'Latest record events',
  'مرتب‌شده بر اساس تاریخ سند': 'Sorted by document date',
  'همه رویدادها': 'All events',
  'هشدارهای بالینی': 'Clinical alerts',
  مورد: 'items',
  'شاخص‌های کلیدی': 'Key indicators',
  'آخرین اندازه‌گیری‌های ثبت‌شده': 'Latest recorded measurements',
  'ضایعه پستان چپ — نیازمند ارزیابی فوری': 'Left breast lesion — needs urgent evaluation',
  'ضایعه ۱۵×۱۰ میلی‌متر در HRCT توراکس؛ سونوگرافی اختصاصی و مشاوره تخصصی توصیه می‌شود.':
    '15×10 mm lesion on thorax HRCT; dedicated ultrasound and specialist consult recommended.',
  'کلبسیلا مقاوم به چند دارو': 'Multi-drug resistant Klebsiella',
  'حساسیت فقط به آمیکاسین و جنتامایسین ثبت شده؛ ادامه درمان باید هدفمند باشد.':
    'Sensitive only to amikacin and gentamicin; therapy must stay targeted.',
  'پیگیری سقط اخیر': 'Follow-up for recent pregnancy loss',
  'سونوگرافی ساک حاملگی را رویت نکرد؛ ویزیت درمانگاه زنان در اولویت است.':
    'Ultrasound saw no gestational sac; gynecology visit is a priority.',
  لیتر: 'L',
  'ضربه/دقیقه': 'bpm',
  نبض: 'Pulse',
  'هوای اتاق': 'Room air',
  'ناکافی — مرزی': 'Insufficient — borderline',
  'کمی پایین': 'Slightly low',
  'در زمان اسپیرومتری': 'At spirometry time',
  'نمایه توده بدنی': 'Body mass index',
  'اضافه‌وزن': 'Overweight',
  'چاقی درجه ۱': 'Obesity class 1',
  'اولویت‌های پیگیری': 'Follow-up priorities',
  'پیشنهادهای مبتنی بر یافته‌های پرونده': 'Suggestions based on record findings',
  'همه پیگیری‌ها و خلاصه': 'All follow-ups & summary',
  'داروها': 'Medications',
  'قلم ثبت‌شده': 'items on file',
  'اسناد اصلی': 'Original documents',
  'پنل ثبت‌شده': 'panels on file',
  مطالعه: 'studies',
  'یادآوری داده:': 'Data reminder:',
  'بخشی از داده‌ها از نسخه‌های دست‌نویس بازخوانی شده است. موارد نیازمند تأیید در بخش خلاصه مشخص شده‌اند.':
    'Some data was transcribed from handwritten pages. Items needing verification are flagged in the summary.',

  /* ---- timeline ---- */
  'تمام اطلاعات پزشکی موجود، مرتب‌شده بر اساس تاریخ سند. هر رویداد به تصویر سند اصلی خود متصل است.':
    'All available medical information, ordered by document date. Every event links to its source document image.',
  'بازه زمانی': 'Time range',
  'شهریور ۱۴۰۴ — آذر ۱۴۰۵': 'Shahrivar 1404 — Azar 1405',
  'رویدادهای نمایش‌داده‌شده': 'Events shown',
  فیلترها: 'Filters',
  'جستجو در عنوان یا شرح...': 'Search title or description…',
  'فقط یافته‌های مهم': 'Important findings only',
  'دسته‌بندی': 'Category',
  'گاه‌شمار در یک نگاه': 'Chronology at a glance',
  'شروع بررسی چشم و توده ملتحمه': 'Eye workup and conjunctival mass begins',
  'پنل جامع آزمایشگاهی و HLA': 'Full lab panel and HLA',
  'تصویربرداری سینوس، ریه و DXA': 'Sinus, lung imaging and DXA',
  'پاتولوژی شوانوم ملتحمه': 'Conjunctival schwannoma pathology',
  'بستری و درمان عفونت ادراری': 'Hospitalization and UTI treatment',
  'اسپیرومتری و تست متاکولین': 'Spirometry and methacholine test',
  'رویدادی با این فیلترها پیدا نشد.': 'No event matches these filters.',
  رویداد: 'event',
  'یافته مهم': 'Key finding',
  'بستن جزئیات': 'Hide details',
  جزئیات: 'Details',
  'پایان فهرست رویدادهای منطبق با فیلتر': 'End of events matching the filter',
  'رویدادها': 'events',

  /* ---- documents view ---- */
  'نسخه‌های تصویری آزمایش‌ها، تصویربرداری، نسخه‌ها و گزارش‌های پاتولوژی؛ برای مشاهده بزرگ‌تر روی هر سند کلیک کنید.':
    'Image copies of labs, imaging, prescriptions and pathology reports; click any document to view it larger.',
  'کل اسناد': 'Total documents',
  'سند تصویری': 'image documents',
  دسترسی: 'Access',
  'ذخیره‌شده در پرونده': 'Stored in the record',
  'جستجو در عنوان، مرکز یا تاریخ...': 'Search title, center or date…',
  'سندی با این مشخصات پیدا نشد.': 'No document matches these criteria.',
  'تصاویر اصلی بدون دستکاری محتوای پزشکی و فقط با بهبود کیفیت برای خوانایی در این آرشیو قرار گرفته‌اند. برخی اسناد تکراری حذف شده‌اند.':
    'Original images are kept unaltered except for quality enhancement for legibility. Some duplicate documents were removed.',
  'سند یکتا از ۳۲ فایل دریافتی': 'unique documents from 32 source files',

  /* ---- labs view ---- */
  'نتایج آزمایشگاهی با مقادیر مرجع سند؛ موارد خارج از محدوده با رنگ مشخص شده‌اند.':
    'Lab results with reference ranges from the source documents; out-of-range items are color-coded.',
  'تعداد تست‌ها': 'Number of tests',
  'یافته غیرطبیعی / مرزی': 'Abnormal / borderline',
  'پنل‌های آزمایش': 'Lab panels',
  تست: 'test',
  'یافته قابل توجه': 'notable findings',
  'راهنمای علائم': 'Flag legend',
  'نمایش همه یافته‌ها': 'Show all findings',
  'جستجوی تست...': 'Search tests…',
  'یافته‌های قابل توجه:': 'Notable findings:',
  'تستی با این فیلتر پیدا نشد.': 'No test matches this filter.',
  نتیجه: 'Result',
  واحد: 'Unit',
  'محدوده مرجع': 'Reference range',
  'جمع‌بندی آزمایشگاهی': 'Lab summary',
  'خوانش سریع مهم‌ترین یافته‌های پنل‌های موجود': 'Quick read of the key findings across panels',
  ایمونولوژی: 'Immunology',
  'همه در محدوده منفی — HLA-B27 منفی': 'All negative — HLA-B27 negative',
  هماتولوژی: 'Hematology',
  'میکروسیتوز خفیف با Hb نرمال؛ نیازمند بررسی آهن': 'Mild microcytosis with normal Hb; iron workup needed',
  التهاب: 'Inflammation',
  'هر دو در محدوده نرمال': 'Both within normal range',
  'عفونت ادراری': 'Urinary tract infection',
  'مقاومت به چند دارو؛ حساس به آمیکاسین/جنتامایسین': 'Multi-drug resistant; amikacin/gentamicin sensitive',

  /* ---- imaging view ---- */
  'تصویربرداری و گزارش‌های پاراکلینیک': 'Imaging & paraclinical reports',
  'گزارش‌های CT، HRCT، سونوگرافی، سنجش تراکم استخوان و OCT — همراه با یافته‌های اصلی و تصویر سند.':
    'CT, HRCT, ultrasound, DXA and OCT reports — with key findings and document images.',
  'مطالعات ثبت‌شده': 'Recorded studies',
  مراکز: 'Centers',
  'توسکا · فیروزگر · طالقانی': 'Tooska · Firouzgar · Taleghani',
  'ریه و راه هوایی': 'Lung & airway',
  'ضخیم‌شدن دیواره برونش‌ها و برونشیت خفیف؛ بدون توده یا افیوژن پلور.':
    'Bronchial wall thickening and mild bronchitis; no mass or pleural effusion.',
  'سینوس‌های پارانازال': 'Paranasal sinuses',
  'سینوزیت مزمن با تشدید التهابی سمت چپ و انسداد OMC دوطرفه.':
    'Chronic sinusitis with left-sided inflammatory flare and bilateral OMC obstruction.',
  'استخوان و لگن': 'Bone & pelvis',
  'تراکم استخوان طبیعی (T-score هیپ −۰٫۵)؛ سونوگرافی شکم و لگن نرمال.':
    'Normal bone density (hip T-score −0.5); normal abdominal and pelvic ultrasound.',
  'مطالعه‌ای در این دسته ثبت نشده است.': 'No study recorded in this category.',
  یافته‌ها: 'Findings',
  'نمایش کمتر': 'Show less',
  'یافته دیگر': 'more findings',
  'تفسیر / جمع‌بندی': 'Impression',
  تصویر: 'Image',
  'اصول خواندن این بخش': 'How to read this section',
  'یافته‌های تصویربرداری باید در بستر علائم بالینی تفسیر شوند و جایگزین معاینه پزشک نیستند.':
    'Imaging findings must be interpreted in clinical context and do not replace a physician exam.',
  'ضایعه پستان چپ در HRCT یک یافته اتفاقی است و نیازمند تصویربرداری اختصاصی پستان است.':
    'The left breast lesion on HRCT is an incidental finding needing dedicated breast imaging.',
  'گزارش OCT در اسناد فاقد تفسیر مکتوب چشم‌پزشک است؛ تصویر ثبت‌شده است.':
    'The OCT record has no written ophthalmologist interpretation; the image is on file.',
  'بر اساس گزارش DXA، تراکم استخوان طبیعی و ریسک شکستگی افزایش نیافته است.':
    'Per the DXA report, bone density is normal and fracture risk is not increased.',
  'تنگی راه هوایی در سطح اوروفارنکس ناشی از بزرگی لوزه‌های زبانی گزارش شده است.':
    'Airway narrowing at the oropharynx is attributed to lingual tonsillar hypertrophy.',

  /* ---- medications view ---- */
  'داروهای بازسازی‌شده از نسخه‌ها، فرم ترخیص و خلاصه بستری. موارد ناخوانا با برچسب «نیازمند تأیید» مشخص شده‌اند.':
    'Medications reconstructed from prescriptions, discharge forms and the admission summary. Illegible items are marked “Needs verification”.',
  'اقلام دارویی': 'Medication items',
  قلم: 'items',
  'حساسیت ثبت‌شده': 'Recorded allergies',
  'گزارش نشده': 'None reported',
  اندیکاسیون: 'Indication',
  'نحوه مصرف': 'How to use',
  'ایمنی دارویی': 'Medication safety',
  'حساسیت دارویی': 'Drug allergy',
  'بیماری کلیوی': 'Kidney function',
  'Cr 0.9 — طبیعی': 'Cr 0.9 — normal',
  آنتی‌بیوگرام: 'Antibiogram',
  'نیازمند تطبیق': 'Needs matching',
  'سیر درمان': 'Treatment course',
  'از نسخه تا بستری': 'From prescription to hospitalization',
  'درمان آسم و بررسی آزمایشگاهی': 'Asthma treatment & lab workup',
  'پنل ایمونولوژی، HLA-B27 و ویتامین D': 'Immunology panel, HLA-B27 and vitamin D',
  'نسخه و آموزش ترخیص': 'Discharge prescription & education',
  'فرم آموزش بیمار و داروهای دست‌نویس': 'Patient education form and handwritten meds',
  'اکسیزیون توده ملتحمه': 'Conjunctival mass excision',
  'پیگیری پاتولوژی و بهبودی محل عمل': 'Pathology follow-up and wound healing',
  'درمان آنتی‌بیوتیکی هدفمند': 'Targeted antibiotic therapy',
  'بر اساس کشت کلبسیلا در بستری ریه': 'Based on Klebsiella culture during lung admission',
  'پیگیری آسم و اسپیرومتری': 'Asthma follow-up & spirometry',
  'ادامه درمان نگهدارنده و پیگیری ریه': 'Continue maintenance therapy, pulmonary follow-up',
  'نسخه‌های موجود': 'Available prescriptions',
  'برای مشاهده متن کامل سند کلیک کنید': 'Click to view the full document',
  'خرداد ۱۴۰۵': 'Khordad 1405',
  'تیر ۱۴۰۵': 'Tir 1405',
  'مهر ۱۴۰۵': 'Mehr 1405',
  'آبان ۱۴۰۵': 'Aban 1405',

  /* ---- summary view ---- */
  'جمع‌بندی یکپارچه پرونده برای مرور سریع بالینی و چاپ. برای اخذ نسخه کاغذی از دکمه چاپ استفاده کنید.':
    'Integrated record summary for quick clinical review and printing. Use the print button for a paper copy.',
  'چاپ خلاصه پرونده': 'Print record summary',
  'تاریخ گزارش': 'Report date',
  '۲۲ آذر ۱۴۰۵': '22 Azar 1405',
  'پرونده پزشکی جامع — خلاصه بالینی': 'Comprehensive medical record — clinical summary',
  'شماره پرونده:': 'File no.:',
  'سن:': 'Age:',
  'قد / وزن:': 'Height / weight:',
  'خلاصه شرح حال': 'History summary',
  'فهرست مسائل (Problem List)': 'Problem list',
  'مسئله بالینی': 'Clinical problem',
  وضعیت: 'Status',
  شدت: 'Severity',
  'از تاریخ': 'Since',
  متوسط: 'Medium',
  'نتایج کلیدی پاراکلینیک': 'Key paraclinical results',
  'الگوی طبیعی — ۱۴۰۵/۰۹/۱۵': 'Normal pattern — 1405/09/15',
  'منفی مرزی (آستانه ۲۰٪)': 'Borderline negative (20% threshold)',
  'برونشیت خفیف؛ بدون توده ریوی': 'Mild bronchitis; no lung mass',
  'تشدید در ماگزیلاری چپ؛ انسداد OMC': 'Flare in left maxillary sinus; OMC obstruction',
  'توده ملتحمه راست، میتوز غیرفعال': 'Right conjunctival mass, mitotically inactive',
  'تراکم استخوان طبیعی': 'Normal bone density',
  'سایر HLA-B alleles: منفی': 'Other HLA-B alleles: negative',
  'حساس: آمیکاسین، جنتامایسین': 'Sensitive: amikacin, gentamicin',
  'برنامه و توصیه‌های پیگیری': 'Follow-up plan & recommendations',
  'یادداشت شفافیت داده': 'Data transparency notes',
  'این خلاصه از': 'This summary was extracted from',
  'سند تصویری پرونده استخراج شده و جایگزین قضاوت بالینی پزشک معالج نیست.':
    'image documents and does not replace the treating physician’s clinical judgment.',
  'تهیه‌شده در تاریخ ۱۴۰۵/۰۹/۲۲ — پرونده شخصی بیمار.':
    'Prepared on 1405/09/22 — the patient’s personal record.',
  'بازبینی‌شده با اسناد اصلی': 'Reviewed against source documents',
  'نکات حساس': 'Critical points',
  'ضایعه پستان چپ': 'Left breast lesion',
  'ارزیابی فوری تصویربرداری/مشاوره': 'Urgent imaging / consult',
  'کلبسیلا مقاوم': 'Resistant Klebsiella',
  'تطبیق آنتی‌بیوتیک با آنتی‌بیوگرام': 'Match antibiotic to antibiogram',
  'سقط اخیر': 'Recent pregnancy loss',
  'پیگیری زنان و مشاوره بارداری': 'Gynecology follow-up & pre-pregnancy counseling',
  آسم: 'Asthma',
  'اکشن‌پلن و پیگیری ریه': 'Action plan & pulmonary follow-up',
  مهم: 'Important',
  پیگیری: 'Follow-up',
  'شاخص‌های پرونده': 'Record metrics',
  'پنل آزمایشگاهی': 'Lab panels',
  'پیگیری پیشنهادی': 'Suggested follow-ups',
  'چاپ این خلاصه': 'Print this summary',
  'آخرین به‌روزرسانی‌ها': 'Latest updates',
  'سه سند پایانی پرونده': 'The record’s three most recent items',

  /* ---- dates / jalali months ---- */
  فروردین: 'Farvardin',
  اردیبهشت: 'Ordibehesht',
  خرداد: 'Khordad',
  تیر: 'Tir',
  مرداد: 'Mordad',
  شهریور: 'Shahrivar',
  مهر: 'Mehr',
  آبان: 'Aban',
  آذر: 'Azar',
  دی: 'Dey',
  بهمن: 'Bahman',
  اسفند: 'Esfand',

  /* ---- documents (titles / shorts / centers / notes) ---- */
  'گزارش تست متاکولین چلنج': 'Methacholine Challenge Test report',
  متاکولین: 'Methacholine',
  'متاکولین چلنج': 'Methacholine challenge',
  'گزارش سی‌تی اسکن ریه و درخواست پزشک': 'Lung CT report and physician request',
  'CT ریه و نامه پزشک': 'Lung CT & doctor letter',
  'مرکز ریه': 'Pulmonary center',
  'گزارش اسپیرومتری': 'Spirometry report',
  اسپیرومتری: 'Spirometry',
  'دکتر محمدرضا مسجدی': 'Dr. Mohammad Reza Masali',
  'آزمایشگاه قلهک — برگه ایمونولوژی': 'Gholhak Lab — immunology sheet',
  'آزمایشگاه قلهک': 'Gholhak Lab',
  'گزارش HLA-B27 و HLA Typing': 'HLA-B27 and HLA Typing report',
  'HLA-B27 / HLA Typing': 'HLA-B27 / HLA Typing',
  'آزمایشگاه قلهک — تکرار برگه ایمونولوژی': 'Gholhak Lab — immunology sheet (repeat)',
  'ایمونولوژی (۲)': 'Immunology (2)',
  'بیوشیمی، آنزیم‌های کبدی و ایمونوگلوبولین‌ها': 'Biochemistry, liver enzymes and immunoglobulins',
  'بیوشیمی و آنزیم‌ها': 'Biochemistry & enzymes',
  'CBC، ESR، سرولوژی و هورمون': 'CBC, ESR, serology and hormones',
  'CBC و سرولوژی': 'CBC & serology',
  'پذیرش و برگ معاینه چشم': 'Admission and eye exam sheet',
  'برگ معاینه چشم': 'Eye exam sheet',
  'کلینیک چشم — دکتر آقایی': 'Eye clinic — Dr. Aghaei',
  'آنالیز ادرار، ANA و ویتامین D': 'Urine analysis, ANA and vitamin D',
  'ادرار، ANA و ویتامین D': 'Urine, ANA & vitamin D',
  'OCT ماکولا — چشم راست': 'Macular OCT — right eye',
  'OCT چشم راست (۱)': 'Right eye OCT (1)',
  'Optovue — چشم راست': 'Optovue — right eye',
  'OCT — تصویر چشم راست (۲)': 'OCT — right eye image (2)',
  'OCT چشم راست (۲)': 'Right eye OCT (2)',
  'گزارش فارسی سنجش تراکم استخوان (DXA)': 'Persian DXA bone density report',
  'DXA — گزارش فارسی': 'DXA — Persian report',
  'بیمارستان طالقانی': 'Taleghani Hospital',
  'سی‌تی اسکن سینوس‌های پارانازال و HRCT توراکس': 'Paranasal sinus CT and thorax HRCT',
  'CT سینوس و توراکس': 'Sinus & thorax CT',
  'مرکز تصویربرداری توسکا': 'Tooska Imaging Center',
  'CT لارنگو برونکوگرافی مجازی + ۳D': 'Virtual CT laryngobronchography + 3D',
  'CT لارنگو برونکوگرافی': 'CT laryngobronchography',
  'تصویر OCT چشم راست (۳)': 'Right eye OCT image (3)',
  'OCT چشم راست (۳)': 'Right eye OCT (3)',
  'گزارش پاتولوژی توده ملتحمه چشم راست': 'Pathology report of right conjunctival mass',
  'پاتولوژی ملتحمه': 'Conjunctival pathology',
  'بیمارستان محب کوثر': 'Moheb Kosar Hospital',
  'خلاصه ترخیص اورژانس — برگه دست‌نویس (خوانایی محدود)': 'Emergency discharge summary — handwritten (limited legibility)',
  'خلاصه ترخیص': 'Discharge summary',
  'مرکز درمانی': 'Medical center',
  'بخشی از دست‌نویس ناخوانا؛ تاریخ پذیرش ۱۴۰۵/۰۴/۳۱': 'Part of the handwriting is illegible; admission date 1405/04/31',
  'DXA ستون فقرات کمری — جزئیات': 'Lumbar spine DXA — details',
  'DXA ستون فقرات': 'Spine DXA',
  'DXA هیپ چپ — جزئیات': 'Left hip DXA — details',
  'DXA هیپ چپ': 'Left hip DXA',
  'سونوگرافی شکم و لگن': 'Abdominal and pelvic ultrasound',
  'مرکز تصویربرداری': 'Imaging center',
  'خلاصه پرونده بستری — Unit Summary': 'Hospital record summary — Unit Summary',
  'خلاصه بستری': 'Admission summary',
  'بیمارستان مسیح دانشوری': 'Masih Daneshvari Hospital',
  'فرم آموزش به بیمار و نسخه دارویی ترخیص': 'Patient education form and discharge prescription',
  'دست‌نویس — نیازمند تأیید داروساز': 'Handwritten — needs pharmacist verification',
  'برگ پذیرش بستری': 'Inpatient admission sheet',
  'برگ پذیرش': 'Admission sheet',
  'فرم آموزش ترخیص — صفحه ۲': 'Discharge education form — page 2',
  'آموزش ترخیص (۲)': 'Discharge education (2)',
  'دست‌نویس — نیازمند تأیید': 'Handwritten — needs verification',
  'درخواست بررسی ANCA': 'ANCA test request',
  'درخواست ANCA': 'ANCA request',
  'نامه و نسخه دست‌نویس پزشک': 'Doctor’s letter and handwritten prescription',
  'نسخه دست‌نویس': 'Handwritten Rx',
  'پزشک معالج': 'Treating physician',
  'بازخوانی ناقص': 'Partial re-read',
  'آنالیز ادرار و کشت — بستری': 'Urine analysis & culture — inpatient',
  'U/A و U/C بستری': 'Inpatient U/A & U/C',
  'آزمایشگاه مسیح دانشوری': 'Masih Daneshvari Lab',
  'کشت ادرار و آنتی‌بیوگرام': 'Urine culture & antibiogram',
  'آنتی‌بیوگرام ادرار': 'Urine antibiogram',
  'عکس بالینی چشم راست — توده ملتحمه فوقانی': 'Clinical photo of right eye — superior conjunctival mass',
  'عکس بالینی چشم': 'Eye clinical photo',
  'عکس بالینی بیمار': 'Patient clinical photo',
  'توده ۶٫۵×۵ میلی‌متر با عروق پرخون مطابق برگه معاینه؛ تاریخ دقیق عکس‌برداری نامشخص است.':
    '6.5×5 mm mass with engorged vessels per the exam sheet; exact photo date unknown.',
  'عکس بالینی نمای نزدیک — توده ملتحمه چشم راست': 'Close-up clinical photo — right conjunctival mass',
  'نمای نزدیک توده': 'Mass close-up',
  'نمای نزدیک از ضایعه ملتحمه؛ تاریخ دقیق عکس‌برداری نامشخص است.':
    'Close-up of the conjunctival lesion; exact photo date unknown.',
  'فوندوسکوپی — مونتاژ تصاویر قاعده چشم': 'Fundoscopy — retinal photo montage',
  فوندوسکوپی: 'Fundoscopy',
  'مونتاژ تصاویر فوندوس از مرکز توسکا؛ تاریخ دقیق مشخص نیست و تفسیر تخصصی نیازمند نظر چشم‌پزشک است.':
    'Fundus photo montage from Tooska center; exact date unknown and specialist interpretation is needed.',
  'فیلم CT سینوس‌های پارانازال (کرونال)': 'Printed sinus CT film (coronal)',
  'فیلم CT سینوس': 'Sinus CT film',
  'فیلم چاپی مرتبط با گزارش CT سینوس در همان تاریخ.': 'Printed film matching the sinus CT report of the same date.',
  'فیلم HRCT توراکس (پنجره ریوی)': 'Thorax HRCT film (lung window)',
  'فیلم HRCT توراکس': 'Thorax HRCT film',
  'فیلم چاپی مرتبط با گزارش HRCT توراکس در همان تاریخ.': 'Printed film matching the thorax HRCT report of the same date.',
  'بازسازی سه‌بعدی CT — نمایشگر DICOM': '3D CT reconstruction — DICOM viewer',
  'بازسازی ۳بعدی CT': '3D CT reconstruction',
  'اسکرین‌شات نمایشگر تصاویر با مهر تاریخ ۱۴۰۵/۰۴/۱۸ — بازسازی سه‌بعدی لارنگوبرونکوگرافی.':
    'Viewer screenshot stamped 1405/04/18 — 3D laryngobronchography reconstruction.',
  'اسپیرومتری — منحنی‌ها و جداول': 'Spirometry — loops and tables',
  'اسپیرومتری (گرافیک)': 'Spirometry (graphics)',
  'بیمارستان مسیح دانشوری — کلینیک PFT': 'Masih Daneshvari Hospital — PFT Clinic',
  'نسخه گرافیکی همان تست اسپیرومتری؛ قد ۱۶۸ و وزن ۸۲ کیلوگرم در این برگه ثبت شده است.':
    'Graphic version of the same spirometry test; height 168 cm and weight 82 kg recorded on this sheet.',
  'رادیوگرافی قفسه سینه (PA) و سینوس (Waters)': 'Chest X-ray (PA) and sinus (Waters)',
  'رادیوگرافی قفسه سینه و سینوس': 'Chest & sinus X-ray',
  'اسناد بیمار': 'Patient documents',
  'تاریخ دقیق روی فیلم مشخص نیست؛ در مجموعه اسناد بیمار موجود است.':
    'Exact date is not visible on the film; it is part of the patient’s document set.',

  /* ---- timeline events ---- */
  'تست تحریکی متاکولین — افت ۱۹٫۶٪ FEV1': 'Methacholine challenge test — 19.6% FEV1 drop',
  'پاسخ مرزی به متاکولین؛ افت FEV1 در دوز ۱۶ میلی‌گرم بر میلی‌لیتر به ۱۹٫۶٪ رسید (آستانه مثبت: ۲۰٪).':
    'Borderline response to methacholine; FEV1 fell 19.6% at 16 mg/mL (positive threshold: 20%).',
  'FEV1 پایه: ۲٫۵ لیتر (۸۵٪ پیش‌بینی‌شده) — FVC: ۳ لیتر (۸۵٪) — PEFR: ۶٫۳':
    'Baseline FEV1: 2.5 L (85% predicted) — FVC: 3 L (85%) — PEFR: 6.3',
  'نسبت FEV1/FVC: ۸۳٪ — PEFR در دوز نهایی: ۵٫۶':
    'FEV1/FVC ratio: 83% — PEFR at final dose: 5.6',
  'روند افت FEV1: پایه ۲٫۵ → دوز ۱: ۲٫۵ (۰٪) → دوز ۲: ۲٫۴ (−۴٪) → دوز ۴: ۲٫۳ (−۸٪) → دوز ۸: ۲٫۲ (−۱۲٪) → دوز ۱۶: ۲٫۰۱ (−۱۹٫۶٪)':
    'FEV1 trend: baseline 2.5 → dose 1: 2.5 (0%) → dose 2: 2.4 (−4%) → dose 4: 2.3 (−8%) → dose 8: 2.2 (−12%) → dose 16: 2.01 (−19.6%)',
  'تفسیر: منفی مرزی (نزدیک به آستانه)؛ هم‌راستا با تشخیص بیماری راه هوایی و نیاز به پیگیری بالینی.':
    'Interpretation: borderline negative (close to threshold); consistent with airway disease and clinical follow-up.',
  'اسپیرومتری — الگوی طبیعی': 'Spirometry — normal pattern',
  'FEV1 برابر ۲٫۵ لیتر (۸۶٪ پیش‌بینی) و FVC برابر ۳ لیتر (۸۵٪)؛ نسبت FEV1/FVC ۸۳٪. SpO₂ ۹۵٪ و نبض ۸۰.':
    'FEV1 2.5 L (86% predicted) and FVC 3 L (85%); FEV1/FVC 83%. SpO₂ 95% and pulse 80.',
  'PEF: ۳۸۰ (۸۰٪ پیش‌بینی) — MVV: ۹۳ (۸۶٪)': 'PEF: 380 (80% predicted) — MVV: 93 (86%)',
  'شاخص‌های پیش‌بینی‌شده: FVC ۳٫۵ / FEV1 ۲٫۹ / FEV1/FVC ۸۲٪':
    'Predicted values: FVC 3.5 / FEV1 2.9 / FEV1/FVC 82%',
  'قد ۱۶۲ سانتی‌متر، وزن ۷۹ کیلوگرم، غیرسیگاری': 'Height 162 cm, weight 79 kg, non-smoker',
  'پزشک: دکتر محمدرضا مسجدی — شماره ارجاع ۵۵۹۹۸': 'Physician: Dr. Mohammad Reza Masali — referral 55998',
  'ترخیص با وضعیت پایدار': 'Discharged in stable condition',
  'پایان بستری ده‌روزه در بخش ریه؛ وضعیت عمومی پایدار و توصیه به پیگیری در درمانگاه ریه و زنان.':
    'End of a ten-day lung ward stay; stable general condition, pulmonary and gynecology follow-up advised.',
  'توصیه ترخیص: مراجعه به درمانگاه ریه، پیگیری مالاریا راش و مراجعه به درمانگاه زنان':
    'Discharge advice: pulmonary clinic visit, malar rash follow-up, gynecology clinic visit',
  'درمان آنتی‌بیوتیکی بر اساس آنتی‌بیوگرام و ادامه مراقبت سرپایی':
    'Antibiotic therapy per antibiogram and continued outpatient care',
  'لازم به ذکر است در سونوگرافی، رویت‌نشدن ساک حاملگی احتمالاً با سقط اخیر مرتبط است.':
    'Note: the ultrasound’s failure to see a gestational sac is likely related to the recent pregnancy loss.',
  'کشت ادرار — کلبسیلا پنومونیه': 'Urine culture — Klebsiella pneumoniae',
  'کلبسیلا پنومونیه؛ حساس به آمیکاسین و جنتامایسین و مقاوم به سفوتاکسیم، سفتازیدیم، سفتریاکسون، سیپروفلوکساسین و ایمپی‌نم.':
    'Klebsiella pneumoniae; sensitive to amikacin and gentamicin, resistant to cefotaxime, ceftazidime, ceftriaxone, ciprofloxacin and imipenem.',
  'حساس: Amikacin، Gentamicin': 'Sensitive: Amikacin, Gentamicin',
  'مقاوم: Cefotaxime، Ceftazidime، Ceftriaxone، Ciprofloxacin، Imipenem':
    'Resistant: Cefotaxime, Ceftazidime, Ceftriaxone, Ciprofloxacin, Imipenem',
  'توصیه: انتخاب آنتی‌بیوتیک هدفمند توسط پزشک معالج.': 'Recommendation: targeted antibiotic choice by the treating physician.',
  'آنالیز ادرار — پروتئین ادرار ۲+ و نیتریت مثبت': 'Urine analysis — protein 2+ and positive nitrite',
  'پروتئین ادرار ۲+، نیتریت مثبت، WBC ۱۸–۲۰ و باکتری فراوان؛ الگوی سازگار با عفونت ادراری.':
    'Urine protein 2+, positive nitrite, WBC 18–20 and many bacteria; pattern consistent with UTI.',
  'رنگ زرد، کدورت نیمه‌شفاف، وزن مخصوص ۱٫۰۲۰، pH ۶': 'Yellow, semi-turbid, specific gravity 1.020, pH 6',
  'نیتریت: مثبت — WBC: ۱۸–۲۰ /hpF — RBC: ۱–۲': 'Nitrite: positive — WBC: 18–20 /hpF — RBC: 1–2',
  'اپیتلیوم ۳–۴، موکوس منفی، باکتری: Many': 'Epithelial cells 3–4, mucus negative, bacteria: Many',
  'بستری در بیمارستان مسیح دانشوری': 'Admission to Masih Daneshvari Hospital',
  'پذیرش با تنگی نفس و بدن‌درد، علائم شبه‌آنفلوانزا و سابقه سقط اخیر. تشخیص نهایی: حمله آسم / بیماری راه هوایی (AWD).':
    'Admitted with dyspnea and body aches, flu-like symptoms and recent pregnancy loss. Final diagnosis: asthma attack / airway disease (AWD).',
  'تاریخ پذیرش: ۱۴۰۵/۰۸/۰۱ ساعت ۱۶:۲۰ — ترخیص: ۱۴۰۵/۰۸/۱۰ ساعت ۱۲:۰۲':
    'Admission: 1405/08/01 at 16:20 — discharge: 1405/08/10 at 12:02',
  'اقدامات: سونوگرافی شکم و لگن، گرافی ریه، بررسی مارکرهای التهابی و انعقادی، درمان آنتی‌بیوتیکی، آزمایشات روتین، اسمیر و کشت خلط':
    'Workup: abdominal/pelvic ultrasound, chest X-ray, inflammatory and coagulation markers, antibiotic therapy, routine labs, sputum smear and culture',
  'نتایج خلاصه: CRP ۴، Na ۱۳۷، K ۳٫۷، R:CR ۰٫۸، U/A نرمال؛ کشت خلط URF+1 و کشت ادرار E. coli (بر اساس خلاصه بستری)':
    'Summary results: CRP 4, Na 137, K 3.7, R:CR 0.8, normal U/A; sputum culture URF+1 and urine culture E. coli (per admission summary)',
  'شرایط ترخیص: پایدار (Stable)': 'Condition at discharge: stable',
  'کبد، کیسه صفرا، کلیه‌ها، طحال، لوزالمعده و مثانه با اندازه و اکوی طبیعی؛ رحم و تخمدان‌ها طبیعی. ساک حاملگی رویت نشد.':
    'Liver, gallbladder, kidneys, spleen, pancreas and bladder normal in size and echo; uterus and ovaries normal. No gestational sac seen.',
  'بدون سنگ یا اتساع مجاری صفراوی و ادراری': 'No stones or biliary/urinary duct dilation',
  'بدون مایع آزاد در شکم': 'No free abdominal fluid',
  'عدم رویت ساک حاملگی — هم‌راستا با سابقه سقط اخیر': 'No gestational sac seen — consistent with recent pregnancy loss',
  'پاتولوژی — شوانوم ملتحمه چشم راست': 'Pathology — right conjunctival schwannoma',
  'توده برداشته‌شده از ملتحمه فوقانی چشم راست: تومور دوک‌سل بدون فعالیت میتوز، سازگار با شوانوم (Schwannoma) خوش‌خیم.':
    'Mass excised from the superior conjunctiva of the right eye: mitotically inactive spindle cell tumor, consistent with benign schwannoma.',
  'نمونه: بافت نرم قهوه‌ای‌روشن، ابعاد ۰٫۸ × ۰٫۵ × ۰٫۲ سانتی‌متر؛ ناحیه کرم‌رنگ ۰٫۵ سانتی‌متر در مقاطع':
    'Specimen: light brown soft tissue, 0.8 × 0.5 × 0.2 cm; 0.5 cm cream-colored area on sections',
  'تشخیص: Upper right conjunctival lesion, excision — Mitotically inactive spindle cell tumor consistent with Schwannoma':
    'Diagnosis: Upper right conjunctival lesion, excision — Mitotically inactive spindle cell tumor consistent with Schwannoma',
  'پاتولوژیست‌ها: دکتر زیاری، دکتر فیروزی، دکتر شایان‌فر، دکتر صداقتی':
    'Pathologists: Dr. Ziyari, Dr. Firouzi, Dr. Shayanfar, Dr. Sedaghati',
  'پذیرش نمونه بافت ملتحمه چشم راست': 'Right conjunctival tissue specimen received',
  'ارسال نمونه اکسیزیون توده ملتحمه فوقانی راست به پاتولوژی بیمارستان محب کوثر.':
    'Right superior conjunctival mass excision sent to Moheb Kosar Hospital pathology.',
  'شماره پاتولوژی: ۱۲۱–۰۴–۰۱۷۶۲ — کد پذیرش: ۱۶۲۴۴۱۳': 'Pathology no.: 121–04–01762 — accession: 1624413',
  'پزشک ارسال‌کننده: دکتر آقایی — بخش چشم': 'Referring physician: Dr. Aghaei — eye department',
  'سنجش تراکم استخوان — طبیعی': 'Bone density (DXA) — normal',
  'DXA ستون فقرات کمری و هیپ چپ: BMD در محدوده طبیعی و ریسک شکستگی غیرافزایشی. T-score کل هیپ چپ −۰٫۵ و ستون فقرات ۰٫۱.':
    'Lumbar spine and left hip DXA: BMD within normal range, fracture risk not increased. Left hip total T-score −0.5, spine 0.1.',
  'ستون فقرات: L1 0.955 / L2 0.994 / L3 1.059 / L4 1.200 — Total 1.055 g/cm² (T-score 0.1, Z-score 0.1)':
    'Spine: L1 0.955 / L2 0.994 / L3 1.059 / L4 1.200 — Total 1.055 g/cm² (T-score 0.1, Z-score 0.1)',
  'هیپ چپ: Neck 0.855 (T 0.1) — Total 0.882 (T −0.5, Z −0.4)':
    'Left hip: Neck 0.855 (T 0.1) — Total 0.882 (T −0.5, Z −0.4)',
  'تفسیر: WHO Classification: Normal — Fracture Risk: Not increased':
    'Interpretation: WHO Classification: Normal — Fracture Risk: Not increased',
  'فرم آموزش بیمار و نسخه ترخیص': 'Patient education form and discharge prescription',
  'فرم ترخیص با نسخه دارویی دست‌نویس و توصیه‌های مراقبت پس از ترخیص. بخش و تشخیص در سند به‌طور کامل خوانا نیست.':
    'Discharge form with handwritten prescription and aftercare advice. Ward and diagnosis are not fully legible in the document.',
  'تاریخ پذیرش در فرم: ۱۴۰۵/۰۴/۳۱ ساعت ۱۸:۲۳': 'Admission date on form: 1405/04/31 at 18:23',
  'توصیه‌ها: مصرف منظم داروها، پیگیری علائم هشدار و مراجعه مجدد':
    'Advice: take medications regularly, watch for warning signs, return if needed',
  'داروهای نسخه‌ای نیازمند بازخوانی و تأیید داروساز هستند.':
    'Prescription medications need re-reading and pharmacist verification.',
  'CT سینوس و HRCT توراکس': 'Sinus CT and thorax HRCT',
  'سینوزیت مزمن با تغییرات التهابی حاد به‌ویژه در سینوس ماگزیلاری چپ، انحراف سپتوم و انسداد OMC؛ در ریه برونشیت خفیف و ضایعه ۱۵×۱۰ میلی‌متر در پستان چپ.':
    'Chronic sinusitis with acute inflammatory changes especially in the left maxillary sinus, septal deviation and OMC obstruction; mild bronchitis in the lung and a 15×10 mm lesion in the left breast.',
  'سینوس‌ها: انحراف سپتوم به راست و چپ، تغییرات پس از توربینکتومی میانی دوطرفه، اوپاسیفیکاسیون تقریباً کامل سینوس فرونتال چپ، تغییرات التهابی اتموئید و ماگزیلاری دوطرفه، ترشحات هایپردنس در سینوس‌ها':
    'Sinuses: septal deviation to right and left, post-bilateral-middleturbinectomy changes, near-complete opacification of the left frontal sinus, inflammatory changes in ethmoid and maxillary sinuses bilaterally, hyperdense secretions',
  'تفسیر: chronic sinusitis with new inflammatory changes especially in left maxillary sinus — obliteration of both OMCs':
    'Interpretation: chronic sinusitis with new inflammatory changes especially in left maxillary sinus — obliteration of both OMCs',
  'توراکس: آتلکتازی نواری در قاعده ریه چپ، ضخیم‌شدن خفیف دیواره برونش‌ها به‌نفع برونشیت خفیف، بدون توده/کانسولیداسیون/لنفادنوپاتی مؤثر':
    'Thorax: band-like atelectasis at the left lung base, mild bronchial wall thickening suggesting mild bronchitis, no mass/consolidation/significant lymphadenopathy',
  'یافته اتفاقی: ضایعه مشخص ۱۵×۱۰ میلی‌متر در بخش داخلی پستان چپ — نیازمند ارزیابی تکمیلی':
    'Incidental finding: well-defined 15×10 mm lesion in the inner left breast — needs further evaluation',
  'CT لارنگوبرونکوگرافی مجازی + ۳D': 'Virtual CT laryngobronchography + 3D',
  'بدون تنگی یا استنوز در لارنکس، تراشه و برونش‌های اصلی. بزرگی لوزه‌های زبانی دوطرفه با تنگی راه هوایی در سطح اوروفارنکس.':
    'No narrowing or stenosis in the larynx, trachea or main bronchi. Bilateral lingual tonsillar enlargement with airway narrowing at the oropharynx.',
  'بزرگی لوزه زبانی راست ۲۰×۱۸ میلی‌متر و چپ ۲۱×۱۷ میلی‌متر':
    'Right lingual tonsil 20×18 mm and left 21×17 mm',
  'اوروفارنکس و قاعده زبان طبیعی — سینوس‌های پیریفورم، چین‌های آری‌اپیگلوت، سوپراگلوت، گلوت و ساب‌گلوت طبیعی':
    'Oropharynx and tongue base normal — piriform sinuses, aryepiglottic folds, supraglottis, glottis and subglottis normal',
  'غضروف‌های لارنکس، تراشه و کارینا طبیعی': 'Laryngeal cartilages, trachea and carina normal',
  'سی‌تی اسکن اسپیرال ریه': 'Spiral lung CT',
  'ضخیم‌شدن دیواره برونش‌ها مطرح‌کننده درجه‌ای از بیماری انسدادی راه هوایی؛ بدون توده، کانسولیداسیون، مایع پلور یا لنفادنوپاتی.':
    'Bronchial wall thickening suggesting some degree of airway obstruction; no mass, consolidation, pleural effusion or lymphadenopathy.',
  'برونشیال wall thickening در هر دو ریه': 'Bronchial wall thickening in both lungs',
  'بدون کدورت غیرطبیعی، بدون اتساع غیرطبیعی عروق، بدون مایع پلور':
    'No abnormal opacity, no abnormal vascular dilation, no pleural fluid',
  'بدون آدنوپاتی مدیاستن یا توده؛ قفسه سینه استخوانی طبیعی': 'No mediastinal adenopathy or mass; bony thorax normal',
  'ارجاع: دکتر پیمان فامیلی — تاریخ درخواست ۱۴۰۵/۰۳/۲۸': 'Referral: Dr. Peyman Famili — request date 1405/03/28',
  'HLA-B27 منفی؛ بررسی آلل‌های HLA-B*07/08/51/52/57 نیز منفی گزارش شد.':
    'HLA-B27 negative; HLA-B*07/08/51/52/57 alleles also reported negative.',
  'روش: HLA-B*27: AS-PCR — نمونه: خون محیطی': 'Method: HLA-B*27: AS-PCR — sample: peripheral blood',
  'نتیجه HLA-B27: Negative': 'HLA-B27 result: Negative',
  'ارجاع: بیمارستان فیروزگر — دریافت نمونه ۱۴۰۵/۰۳/۲۳': 'Referral: Firouzgar Hospital — sample received 1405/03/23',
  'دریافت نمونه مولکولی HLA-B27': 'HLA-B27 molecular sample received',
  'نمونه خون برای بررسی HLA-B*27 به روش AS-PCR در آزمایشگاه قلهک دریافت شد.':
    'Blood sample for HLA-B*27 by AS-PCR received at Gholhak Lab.',
  'پنل جامع آزمایشگاهی — قلهک': 'Comprehensive lab panel — Gholhak',
  'هموگلوبین و پلاکت نرمال، MCV/MCH پایین، ESR ۱۵، CRP ۷ (نرمال). اتوآنتی‌بادی‌های ANA، ANCA، Anti-CCP، Anti-dsDNA و HLA-B27 منفی. ویتامین D مرزی و کلسیم پایین.':
    'Hemoglobin and platelets normal, low MCV/MCH, ESR 15, CRP 7 (normal). ANA, ANCA, Anti-CCP, Anti-dsDNA and HLA-B27 autoantibodies negative. Borderline vitamin D and low calcium.',
  'هماتولوژی: WBC 10.6 (بالا)، Hb 13.1، Plt 413، MCV 76.1 (پایین)، MCH 24.5 (پایین)':
    'Hematology: WBC 10.6 (high), Hb 13.1, Plt 413, MCV 76.1 (low), MCH 24.5 (low)',
  'بیوشیمی: Cr 0.9، AST 12، ALT 12، ALP 219، LDH 291، Ca 8.1 (پایین)، CRP 7.0':
    'Biochemistry: Cr 0.9, AST 12, ALT 12, ALP 219, LDH 291, Ca 8.1 (low), CRP 7.0',
  'ایمونولوژی: ANA 2.81 (منفی)، C-ANCA 0.9، P-ANCA 5.9، Anti-dsDNA 11.0، Anti-CCP 3.52':
    'Immunology: ANA 2.81 (negative), C-ANCA 0.9, P-ANCA 5.9, Anti-dsDNA 11.0, Anti-CCP 3.52',
  'ویتامین D: 30.0 ng/mL (ناکافی) — TSH 3.86 طبیعی — ادرار: وزن مخصوص 1.030':
    'Vitamin D: 30.0 ng/mL (insufficient) — TSH 3.86 normal — urine: specific gravity 1.030',
  'درخواست بررسی HLA-B27': 'HLA-B27 test request',
  'درخواست و نمونه‌گیری HLA-B27 توسط دکتر نسترن امینی؛ گزارش اولیه ۱۴۰۵/۰۲/۱۳ و گزارش مولکولی ۱۴۰۵/۰۳/۲۷.':
    'HLA-B27 ordered and sampled by Dr. Nastaran Amini; initial report 1405/02/13 and molecular report 1405/03/27.',
  'معاینه چشم و OCT — توده ملتحمه راست': 'Eye exam and OCT — right conjunctival mass',
  'توده ۶٫۵×۵ میلی‌متر در ملتحمه فوقانی چشم راست با عروق پرخون؛ حدت بینایی راست ۹/۱۰ و چپ ۱۰/۱۰. سایر اجزای معاینه طبیعی.':
    '6.5×5 mm mass in the superior conjunctiva of the right eye with engorged vessels; visual acuity right 9/10, left 10/10. Other exam components normal.',
  'شکایت: درد چشم — تشخیص اولیه: توده ملتحمه': 'Complaint: eye pain — initial diagnosis: conjunctival mass',
  'سابقه: آسم تحت درمان؛ خشکی چشم': 'History: treated asthma; dry eye',
  'معاینه: Fissure، Lid، Pupil و Lacrimal طبیعی — CONJ راست توده ۶٫۵×۵ میلی‌متر با عروق پرخون':
    'Exam: fissure, lid, pupil and lacrimal normal — right CONJ 6.5×5 mm mass with engorged vessels',
  'پزشک معالج: دکتر حسین آقایی — کلینیک قرنیه': 'Treating physician: Dr. Hossein Aghaei — cornea clinic',
  'OCT ماکولا چشم راست در همان تاریخ انجام شد.': 'Right eye macular OCT was done the same day.',

  /* ---- problems ---- */
  'آسم / بیماری راه هوایی (AWD)': 'Asthma / airway disease (AWD)',
  'بستری با حمله آسم در آبان ۱۴۰۵؛ CT: ضخیم‌شدن دیواره برونش. اسپیرومتری طبیعی، متاکولین با افت ۱۹٫۶٪ (منفی مرزی).':
    'Hospitalized with an asthma attack in Aban 1405; CT: bronchial wall thickening. Normal spirometry, methacholine drop 19.6% (borderline negative).',
  'سینوزیت مزمن با تشدید حاد': 'Chronic sinusitis with acute flare',
  'اوپاسیفیکاسیون تقریباً کامل فرونتال چپ، درگیری اتموئید و ماگزیلاری دوطرفه، انسداد OMC و انحراف سپتوم؛ سابقه توربینکتومی.':
    'Near-complete left frontal opacification, bilateral ethmoid and maxillary involvement, OMC obstruction and septal deviation; turbinectomy history.',
  'شوانوم ملتحمه چشم راست — پس از اکسیزیون': 'Right conjunctival schwannoma — after excision',
  'توده ۶٫۵×۵ میلی‌متر ملتحمه فوقانی راست؛ پاتولوژی ۱۴۰۵/۰۷/۰۹: تومور دوک‌سل بدون میتوز سازگار با شوانوم خوش‌خیم.':
    '6.5×5 mm mass in right superior conjunctiva; pathology 1405/07/09: mitotically inactive spindle cell tumor consistent with benign schwannoma.',
  'عفونت ادراری با کلبسیلا پنومونیه': 'Klebsiella pneumoniae UTI',
  'پروتئین ۲+ و نیتریت مثبت؛ کشت مثبت برای کلبسیلا. حساس به آمیکاسین/جنتامایسین و مقاوم به چند سفالوسپورین و سیپروفلوکساسین.':
    'Protein 2+ and positive nitrite; culture positive for Klebsiella. Sensitive to amikacin/gentamicin, resistant to several cephalosporins and ciprofloxacin.',
  'سابقه سقط اخیر': 'Recent pregnancy loss',
  'در بستری آبان ۱۴۰۵ سابقه سقط اخیر ثبت شده؛ سونوگرافی ساک حاملگی را رویت نکرد. توصیه پیگیری در درمانگاه زنان.':
    'Recent pregnancy loss documented in the Aban 1405 admission; ultrasound saw no gestational sac. Gynecology follow-up advised.',
  'ضایعه ۱۵×۱۰ میلی‌متر پستان چپ': '15×10 mm left breast lesion',
  'یافته اتفاقی HRCT توراکس در بخش داخلی پستان چپ؛ نیازمند سونوگرافی پستان و ارزیابی تخصصی.':
    'Incidental thorax HRCT finding in the inner left breast; needs breast ultrasound and specialist assessment.',
  'بزرگی لوزه‌های زبانی و تنگی اوروفارنکس': 'Lingual tonsillar hypertrophy and oropharyngeal narrowing',
  'لوزه زبانی راست ۲۰×۱۸ و چپ ۲۱×۱۷ میلی‌متر با تنگی راه هوایی در سطح اوروفارنکس؛ بدون تنگی لارنکس یا تراشه.':
    'Right lingual tonsil 20×18 and left 21×17 mm with airway narrowing at the oropharynx; no laryngeal or tracheal stenosis.',
  'کمبود ویتامین D و هیپوکلسمی خفیف': 'Vitamin D insufficiency and mild hypocalcemia',
  'ویتامین D برابر ۳۰ ng/mL (ناکافی) و کلسیم ۸٫۱ mg/dL؛ تراکم استخوان طبیعی. نیازمند مکمل و پیگیری.':
    'Vitamin D 30 ng/mL (insufficient) and calcium 8.1 mg/dL; normal bone density. Needs supplements and follow-up.',
  'MCV/MCH پایین با هموگلوبین نرمال': 'Low MCV/MCH with normal hemoglobin',
  'MCV 76.1 fL و MCH 24.5 pg با Hb 13.1 g/dL؛ بررسی آهن/فریتین و علل ارثی میکروسیتوز توصیه می‌شود.':
    'MCV 76.1 fL and MCH 24.5 pg with Hb 13.1 g/dL; iron/ferritin workup and hereditary microcytosis evaluation recommended.',

  /* ---- labs ---- */
  'هماتولوژی، سرولوژی و هورمون': 'Hematology, serology and hormones',
  'آزمایشگاه قلهک — بخش ژنتیک': 'Gholhak Lab — genetics dept.',
  'ارجاع: بیمارستان فیروزگر': 'Referral: Firouzgar Hospital',
  'روش AS-PCR روی DNA استخراج‌شده از خون محیطی.': 'AS-PCR on DNA extracted from peripheral blood.',
  'شمارش خون کامل (CBC & Diff)': 'Complete blood count (CBC & Diff)',
  ESR: 'ESR',
  'ESR — 1 hour': 'ESR — 1 hour',
  'زن < 20': 'Female < 20',
  سرولوژی: 'Serology',
  هورمون: 'Hormone',
  بیوشیمی: 'Biochemistry',
  'تا 31': 'up to 31',
  'تا 34': 'up to 34',
  'بزرگسال < 306': 'Adults < 306',
  'تا 10': 'up to 10',
  'ایمونوگلوبولین‌ها و کلسیم': 'Immunoglobulins & calcium',
  'آنالیز کامل ادرار': 'Complete urine analysis',
  'ایمونولوژی و ویتامین‌ها': 'Immunology & vitamins',
  'HLA-B27 و HLA Typing': 'HLA-B27 & HLA Typing',
  'Ankylosing Spondylitis Marker': 'Ankylosing Spondylitis Marker',
  'آنالیز و کشت ادرار — بستری': 'Urine analysis & culture — inpatient',
  'درخواست‌کننده: پزشک معالج': 'Ordered by: treating physician',
  'آزمایش‌های خلاصه بستری': 'Admission summary labs',
  'مقادیر مندرج در خلاصه پرونده بستری؛ مرجع توسط سند ذکر نشده است.':
    'Values from the admission record summary; no reference range stated in the document.',
  'پاراکلینیک بستری': 'Admission paraclinical',
  'Urine culture (خلاصه)': 'Urine culture (summary)',
  'No growth': 'No growth',

  /* ---- imaging ---- */
  'سی‌تی اسکن سینوس‌های پارانازال (کرونال)': 'Paranasal sinus CT (coronal)',
  'دکتر امیرافزاز فلاح': 'Dr. Amir Afzal Falah',
  'انحراف سپتوم بینی به سمت راست و چپ.': 'Nasal septum deviation to right and left.',
  'تغییرات پس از جراحی توربینکتومی میانی دوطرفه.': 'Changes after bilateral middle turbinectomy.',
  'اوپاسیفیکاسیون تقریباً کامل سینوس فرونتال چپ و اوپاسیفیکاسیون نسبی اتموئید و ماگزیلاری دوطرفه.':
    'Near-complete opacification of the left frontal sinus and partial opacification of ethmoid and maxillary sinuses bilaterally.',
  'ضخیم‌شدن مخاط سینوس فرونتال راست و ترشحات هایپردنس.': 'Right frontal sinus mucosal thickening and hyperdense secretions.',
  'انسداد هر دو OMC (Ostiomeatal Complex).': 'Obstruction of both OMCs (Ostiomeatal Complex).',
  'سینوزیت مزمن همراه با تغییرات التهابی جدید، به‌ویژه در سینوس ماگزیلاری چپ.':
    'Chronic sinusitis with new inflammatory changes, especially in the left maxillary sinus.',
  'HRCT توراکس': 'Thorax HRCT',
  'Spiral Multi-slice HRCT + MPR': 'Spiral Multi-slice HRCT + MPR',
  'ضایعه مشخص ۱۵×۱۰ میلی‌متر در بخش داخلی پستان چپ.': 'Well-defined 15×10 mm lesion in the inner left breast.',
  'آتلکتازی نواری در قاعده ریه چپ.': 'Band-like atelectasis at the left lung base.',
  'ضخیم‌شدن خفیف دیواره برونش‌ها در هر دو ریه به‌نفع برونشیت خفیف.':
    'Mild bronchial wall thickening in both lungs suggesting mild bronchitis.',
  'بدون توده فوکال ریوی، کانسولیداسیون یا انفیلتراسیون.': 'No focal lung mass, consolidation or infiltration.',
  'بدون لنفادنوپاتی یا توده قابل توجه در مدیاستن؛ بدون ضخیم‌شدن پلور و بدون تجمع مایع.':
    'No lymphadenopathy or significant mediastinal mass; no pleural thickening or fluid.',
  'قفسه سینه استخوانی طبیعی.': 'Bony thorax normal.',
  'برونشیت خفیف؛ آتلکتازی قاعده ریه چپ؛ ضایعه پستان چپ نیازمند ارزیابی تکمیلی.':
    'Mild bronchitis; left lung base atelectasis; left breast lesion needs further evaluation.',
  'Multi-slice Spiral + MinIP + MPR + Volume Rendering': 'Multi-slice Spiral + MinIP + MPR + Volume Rendering',
  'بدون شواهد تنگی یا استنوز در لارنکس، تراشه یا برونش‌های اصلی.': 'No evidence of narrowing or stenosis in larynx, trachea or main bronchi.',
  'بزرگی لوزه زبانی دوطرفه: راست ۲۰×۱۸ و چپ ۲۱×۱۷ میلی‌متر.':
    'Bilateral lingual tonsillar enlargement: right 20×18 and left 21×17 mm.',
  'تنگی راه هوایی در سطح اوروفارنکس.': 'Airway narrowing at the oropharynx.',
  'اوروفارنکس و قاعده زبان طبیعی؛ سینوس پیریفورم، چین آری‌اپیگلوت، سوپراگلوت، گلوت، ساب‌گلوت و ونتریکول‌های لارنکس طبیعی.':
    'Oropharynx and tongue base normal; piriform sinus, aryepiglottic fold, supraglottis, glottis, subglottis and laryngeal ventricles normal.',
  'بزرگی لوزه‌های زبانی با کاهش کالیبر راه هوایی در سطح اوروفارنکس؛ بدون تنگی لارنگوتراشه‌ای.':
    'Lingual tonsillar enlargement with reduced airway caliber at the oropharynx; no laryngotracheal stenosis.',
  'مرکز آموزشی و درمانی فیروزگر': 'Firouzgar Educational & Medical Center',
  'تغییرات التهابی برونشال سازگار با بیماری راه هوایی؛ بدون یافته حاد ریوی.':
    'Bronchial inflammatory changes consistent with airway disease; no acute lung finding.',
  'سنجش تراکم استخوان — ستون فقرات و هیپ': 'Bone density — spine and hip',
  'بیمارستان طالقانی — بخش پزشکی هسته‌ای': 'Taleghani Hospital — Nuclear Medicine',
  'DXA — Holologic Explorer': 'DXA — Hologic Explorer',
  'ارجاع پزشک': 'Physician referral',
  'ستون فقرات کمری L1–L4: BMD کل ۱٫۰۵۵ گرم بر سانتی‌متر مربع — T-score 0.1، Z-score 0.1.':
    'Lumbar spine L1–L4: total BMD 1.055 g/cm² — T-score 0.1, Z-score 0.1.',
  'گردن فمور: ۰٫۸۵۵ — T-score 0.1، Z-score 0.2.': 'Femoral neck: 0.855 — T-score 0.1, Z-score 0.2.',
  'هیپ چپ (Total): ۰٫۸۸۲ — T-score −۰٫۵، Z-score −۰٫۴.': 'Left hip (Total): 0.882 — T-score −0.5, Z-score −0.4.',
  'WHO Classification: Normal — Fracture Risk: Not increased.': 'WHO Classification: Normal — Fracture Risk: Not increased.',
  'تراکم استخوان در محدوده طبیعی؛ ریسک شکستگی افزایش نیافته است.':
    'Bone density within normal range; fracture risk is not increased.',
  Ultrasonography: 'Ultrasonography',
  'کبد با اندازه و اکوی طبیعی؛ بدون ضایعه فوکال.': 'Liver normal in size and echo; no focal lesion.',
  'کیسه صفرا طبیعی و بدون سنگ؛ مجاری صفراوی بدون اتساع.': 'Gallbladder normal without stones; bile ducts not dilated.',
  'کلیه‌ها با اندازه و شکل طبیعی؛ بدون سنگ یا هیدرونفروز.': 'Kidneys normal in size and shape; no stones or hydronephrosis.',
  'طحال و لوزالمعده طبیعی؛ مثانه با دیواره طبیعی.': 'Spleen and pancreas normal; bladder wall normal.',
  'رحم و تخمدان‌ها طبیعی؛ بدون مایع آزاد در لگن.': 'Uterus and ovaries normal; no free fluid in the pelvis.',
  'ساک حاملگی رویت نشد.': 'No gestational sac seen.',
  'سونوگرافی شکم و لگن نرمال؛ رویت‌نشدن ساک حاملگی هم‌راستا با سابقه سقط اخیر.':
    'Normal abdominal and pelvic ultrasound; no gestational sac seen, consistent with recent pregnancy loss.',
  'Optovue — تصویربرداری شبکیه': 'Optovue — retinal imaging',
  'دکتر حسین آقایی': 'Dr. Hossein Aghaei',
  'تصویربرداری OCT ماکولا چشم راست انجام شد.': 'Right eye macular OCT imaging was performed.',
  'اسکن خطی با نرم‌افزار Optovue / Software Version 2018.1.1.63.':
    'Line scan with Optovue software, version 2018.1.1.63.',
  'تصاویر برای بررسی همزمان با معاینه بالینی چشم و پیگیری توده ملتحمه ثبت شده‌اند.':
    'Images recorded for review alongside the clinical eye exam and conjunctival mass follow-up.',
  'تصویر OCT ثبت‌شده؛ تفسیر نهایی نیازمند بازخوانی توسط چشم‌پزشک است.':
    'OCT image on file; final interpretation requires ophthalmologist review.',
  'یافته اتفاقی پستان چپ در HRCT': 'Incidental left breast finding on HRCT',
  'ضایعه well-defined با ابعاد ۱۵×۱۰ میلی‌متر در بخش داخلی پستان چپ.':
    'Well-defined lesion measuring 15×10 mm in the inner left breast.',
  'بدون لنفادنوپاتی زیربغل یا مدیاستن در تصویر.': 'No axillary or mediastinal lymphadenopathy in the image.',
  'نیازمند سونوگرافی اختصاصی پستان و ارزیابی تخصصی برای تعیین ماهیت ضایعه.':
    'Needs dedicated breast ultrasound and specialist assessment to determine lesion nature.',

  /* ---- medications ---- */
  'درمان استنشاقی کنترل‌کننده آسم (کورتیکواستروئید استنشاقی)':
    'Inhaled asthma controller therapy (inhaled corticosteroid)',
  'طبق نسخه': 'Per prescription',
  استنشاقی: 'Inhaled',
  'دوز نگهدارنده — هر ۱۲ ساعت': 'Maintenance dose — every 12 hours',
  'کنترل التهاب راه هوایی و پیشگیری از حملات آسم': 'Airway inflammation control and asthma attack prevention',
  'نام و دوز دقیق در نسخه دست‌نویس نیازمند بازخوانی و تأیید داروساز است.':
    'Exact name and dose on the handwritten prescription need re-reading and pharmacist verification.',
  'سالبوتامول (اسپری تسکینی)': 'Salbutamol (reliever inhaler)',
  'در صورت نیاز (PRN)': 'As needed (PRN)',
  'تسکین سریع تنگی نفس و برونکواسپاسم': 'Rapid relief of dyspnea and bronchospasm',
  'ثبت بر اساس سابقه درمان دارویی آسم؛ جزئیات نسخه نیازمند تأیید.':
    'Recorded from asthma medication history; prescription details need verification.',
  'آنتی‌بیوتیک هدفمند بر اساس آنتی‌بیوگرام': 'Targeted antibiotic per antibiogram',
  'طبق دستور': 'As directed',
  تزریقی: 'Injectable',
  'طی بستری آبان ۱۴۰۵': 'During the Aban 1405 admission',
  'درمان عفونت ادراری کلبسیلا پنومونیه': 'Treatment of Klebsiella pneumoniae UTI',
  'کلبسیلا به آمیکاسین و جنتامایسین حساس و به چند داروی دیگر مقاوم بود.':
    'Klebsiella was sensitive to amikacin and gentamicin and resistant to several other drugs.',
  'مکمل ویتامین D': 'Vitamin D supplement',
  'طبق دستور پزشک': 'Per physician instruction',
  خوراکی: 'Oral',
  'هفتگی / ماهانه': 'Weekly / monthly',
  'اصلاح سطح ویتامین D (۳۰ ng/mL)': 'Correcting vitamin D level (30 ng/mL)',
  'دوز دقیق مکمل در اسناد موجود ثبت نشده است.': 'Exact supplement dose is not recorded in available documents.',
  'مکمل کلسیم': 'Calcium supplement',
  روزانه: 'Daily',
  'هیپوکلسمی خفیف (Ca 8.1 mg/dL)': 'Mild hypocalcemia (Ca 8.1 mg/dL)',
  'با توجه به تراکم استخوان نرمال، دوز نیازمند تعیین پزشک است.':
    'Given normal bone density, the dose must be set by a physician.',
  'فهرست دارویی از نسخه‌ها و فرم‌های ترخیص موجود بازسازی شده است؛ چند مورد دست‌نویس ناخوانا بوده و با برچسب «نیازمند تأیید» مشخص شده‌اند.':
    'The medication list was reconstructed from available prescriptions and discharge forms; some handwritten items were illegible and are marked “Needs verification”.',
  'پیش از ادامه درمان، تداخل‌ها و دوزها باید توسط پزشک معالج یا داروساز بازبینی شوند.':
    'Before continuing therapy, interactions and doses must be reviewed by the treating physician or pharmacist.',

  /* ---- clinical summary ---- */
  'بیمار خانم ۳۲ ساله، غیرسیگاری، با سابقه بیماری راه هوایی/آسم و بستری اخیر در بیمارستان مسیح دانشوری (۱۴۰۵/۰۸/۰۱ تا ۱۴۰۵/۰۸/۱۰) به دلیل حمله آسم در زمینه علائم شبه‌آنفلوانزا و سابقه سقط اخیر. در تصویربرداری، سینوزیت مزمن با تشدید التهابی، ضخیم‌شدن دیواره برونش و بزرگی لوزه‌های زبانی با تنگی اوروفارنکس دیده شده است. اسپیرومتری الگوی طبیعی دارد و تست متاکولین با افت ۱۹٫۶٪ FEV1 در آستانه مثبت‌شدن است. توده ملتحمه چشم راست تحت اکسیزیون قرار گرفته و پاتولوژی شوانوم خوش‌خیم را نشان داده است. عفونت ادراری کلبسیلا در بستری اخیر شناسایی و بر اساس آنتی‌بیوگرام درمان شده است. کمبود مرزی ویتامین D، هیپوکلسمی خفیف و اندیس‌های میکروسیتیک نیازمند پیگیری هستند. ضایعه اتفاقی ۱۵×۱۰ میلی‌متر پستان چپ از مهم‌ترین موارد نیازمند ارزیابی تکمیلی است.':
    '32-year-old female, non-smoker, with a history of airway disease/asthma and a recent admission at Masih Daneshvari Hospital (1405/08/01 to 1405/08/10) for an asthma attack with flu-like symptoms and a recent pregnancy loss. Imaging showed chronic sinusitis with inflammatory flare, bronchial wall thickening and lingual tonsillar enlargement with oropharyngeal narrowing. Spirometry is normal and the methacholine test shows a 19.6% FEV1 drop, borderline positive. The right conjunctival mass was excised and pathology showed a benign schwannoma. Klebsiella UTI was identified during the recent admission and treated per the antibiogram. Borderline vitamin D deficiency, mild hypocalcemia and microcytic indices need follow-up. The incidental 15×10 mm left breast lesion is among the most important items needing further evaluation.',

  /* ---- follow-ups ---- */
  'ارزیابی توده پستان چپ': 'Left breast lesion assessment',
  'سونوگرافی اختصاصی پستان و در صورت لزوم مشاوره جراحی/بیوپسی برای ضایعه ۱۵×۱۰ میلی‌متر کشف‌شده در HRCT.':
    'Dedicated breast ultrasound and surgical consult/biopsy if needed for the 15×10 mm lesion found on HRCT.',
  'جراحی / تصویربرداری پستان': 'Surgery / breast imaging',
  'پیگیری سقط و سلامت باروری': 'Pregnancy loss & reproductive health follow-up',
  'ویزیت درمانگاه زنان، بررسی ساک حاملگی و علائم حیاتی، ارزیابی آزمایشگاهی و مشاوره پیش از بارداری بعدی.':
    'Gynecology clinic visit, gestational sac and vital sign check, lab assessment and counseling before the next pregnancy.',
  'زنان و زایمان': 'Obstetrics & Gynecology',
  'کنترل و درمان آسم': 'Asthma control & treatment',
  'پیگیری درمانگاه ریه، آموزش تکنیک اسپری، بررسی پایبندی درمان، اکشن‌پلن آسم و کنترل محرک‌ها/سینوزیت.':
    'Pulmonary clinic follow-up, inhaler technique training, adherence check, asthma action plan and trigger/sinusitis control.',
  'ریه و آلرژی': 'Pulmonology & allergy',
  'پیگیری عفونت ادراری': 'UTI follow-up',
  'کنترل علائم ادراری و در صورت لزوم کشت ادرار کنترل پس از درمان بر اساس آنتی‌بیوگرام.':
    'Monitor urinary symptoms and, if needed, a control urine culture after treatment per the antibiogram.',
  'عفونی / کلیه و مجاری ادراری': 'Infectious disease / Urology',
  'ارزیابی توده ملتحمه': 'Conjunctival mass assessment',
  'معاینه مجدد چشم‌پزشکی و پیگیری بهبودی محل اکسیزیون؛ شوانوم خوش‌خیم است ولی معاینه دوره‌ای توصیه می‌شود.':
    'Repeat ophthalmology exam and excision-site healing follow-up; the schwannoma is benign but periodic exams are advised.',
  'چشم‌پزشکی': 'Ophthalmology',
  'بررسی میکروسیتوز و ویتامین D': 'Microcytosis & vitamin D workup',
  'اندازه‌گیری فریتین، آهن، TIBC، الکتروفورز هموگلوبین و اصلاح کمبود ویتامین D/کلسیم.':
    'Measure ferritin, iron, TIBC, hemoglobin electrophoresis and correct vitamin D/calcium deficiency.',
  'خون / تغذیه': 'Hematology / Nutrition',
  'پیگیری سینوزیت مزمن': 'Chronic sinusitis follow-up',
  'ارزیابی مجدد توسط گوش‌وگلو‌وبینی و تصمیم‌گیری در مورد درمان دارویی یا جراحی سینوس به‌ویژه سمت چپ.':
    'ENT reassessment and decision on medical vs. surgical sinus treatment, especially on the left side.',
  'گوش و گلو و بینی': 'ENT',
  'ارزیابی بزرگی لوزه زبانی': 'Lingual tonsil enlargement assessment',
  'بررسی علائم انسدادی خواب/دشواری تنفسی و ارتباط آن با آسم و تنگی اوروفارنکس.':
    'Assess sleep obstructive symptoms/dyspnea and their link to asthma and oropharyngeal narrowing.',

  /* ---- data quality notes ---- */
  'بیشتر تاریخ‌ها از نسخه‌های شمسی اسناد استخراج و به میلادی معادل‌سازی شده‌اند؛ مرجع نمایش، تاریخ شمسی است.':
    'Most dates were extracted from the documents’ Jalali dates and converted to Gregorian; Jalali dates are the display reference.',
  'تاریخ تولد ۱۳۷۳/۰۲/۲۴ (معادل ۱۴ مه ۱۹۹۴) طبق برگه معاینه چشم بیمارستان مدرس و خلاصه بستری مسیح دانشوری تأیید شده است؛ برگه اسپیرومتری مسیح دانشوری نیز ۱۱/۵/۱۹۹۴ و سن ۳۲ سال را ثبت کرده است.':
    'Date of birth 1373/02/24 (= 14 May 1994) is confirmed by the Modarres Hospital eye exam sheet and the Masih Daneshvari admission summary; the Masih Daneshvari spirometry sheet also records 11/5/1994 and age 32.',
  'قد و وزن در اسناد مختلف متفاوت ثبت شده است: ۱۶۲ سانتی‌متر (جدول اسپیرومتری)، ۱۶۳ (DXA) و ۱۶۸ سانتی‌متر با وزن ۸۲ کیلوگرم (برگه گرافیکی اسپیرومتری مسیح دانشوری)؛ وزن‌های ۷۹ و ۸۰ کیلوگرم نیز در اسناد دیده می‌شود.':
    'Height and weight vary across documents: 162 cm (spirometry table), 163 (DXA) and 168 cm with 82 kg (Masih Daneshvari graphic spirometry); weights of 79 and 80 kg also appear.',
  'دوز داروهای نسخه‌های دست‌نویس ۱۴۰۵/۰۴/۳۱ خوانای کامل ندارد و باید توسط پزشک/داروساز تأیید شود.':
    'Drug doses on the 1405/04/31 handwritten prescriptions are not fully legible and must be verified by a physician/pharmacist.',
  'گزارش متاکولین با افت ۱۹٫۶٪ دقیقاً زیر آستانه ۲۰٪ است؛ تفسیر نهایی نیازمند قضاوت پزشک معالج است.':
    'The methacholine report with a 19.6% drop is just below the 20% threshold; final interpretation requires clinical judgment.',
  'در خلاصه بستری کشت ادرار E. coli و در برگه آزمایش اختصاصی کلبسیلا پنومونیه گزارش شده است؛ اختلاف بین دو سند وجود دارد و باید با آزمایشگاه/پزشک کنترل شود.':
    'The admission summary reports E. coli urine culture while the dedicated lab sheet reports Klebsiella pneumoniae; the documents disagree and this should be checked with the lab/physician.',
  'تاریخ پذیرش پنل آزمایشگاهی قلهک ۱۴۰۵/۰۳/۱۱ ثبت شده، در حالی که نمونه HLA در ۱۴۰۵/۰۳/۲۳ دریافت و در ۱۴۰۵/۰۳/۲۷ گزارش شده است؛ تاریخ‌ها از خود اسناد نقل شده‌اند.':
    'The Gholhak lab panel is dated 1405/03/11 while the HLA sample was received 1405/03/23 and reported 1405/03/27; dates are quoted from the documents themselves.',

  /* ---- lab panel titles / misc values ---- */
  'بیوشیمی و آنزیم‌های کبدی': 'Biochemistry & liver enzymes',
  'Negative': 'Negative',
  'Sensitive': 'Sensitive',
  'Resistant': 'Resistant',
  'Klebsiella pneumoniae': 'Klebsiella pneumoniae',
  'Yellow': 'Yellow',
  'Semi Clear': 'Semi Clear',
  'Semi Turbid': 'Semi Turbid',
  'Few': 'Few',
  'Many': 'Many',
  'Rare': 'Rare',
  'Color': 'Color',
  'Appearance': 'Appearance',
  'Admission Paraclinical': 'Admission Paraclinical',
  'Urine Analysis': 'Urine Analysis',
  'Urine Culture & Antibiogram': 'Urine Culture & Antibiogram',
  'Complete Urine Analysis': 'Complete Urine Analysis',
  'Immunology & Vitamins': 'Immunology & Vitamins',
  'Molecular Genetics': 'Molecular Genetics',
  'Inorganic / Immunology': 'Inorganic / Immunology',

  /* ---- late audit additions ---- */
  'آزمایشگاه بیمارستان مسیح دانشوری': 'Masih Daneshvari Hospital Lab',
  'آنالیز ادرار': 'Urine Analysis',
  'افت ۱۹٫۶٪ در FEV1': '19.6% drop in FEV1',
  'الگوی مطرح‌کننده درجه‌ای از بیماری انسدادی راه هوایی.':
    'Pattern suggesting some degree of obstructive airway disease.',
  'بدون مایع در فضای جنبی؛ بدون آدنوپاتی یا توده مدیاستن.':
    'No fluid in the pleural space; no adenopathy or mediastinal mass.',
  'بدون کدورت غیرطبیعی، بدون اتساع غیرطبیعی عروق ریوی.':
    'No abnormal opacity, no abnormal pulmonary vascular dilation.',
  'دکتر نسترن امینی': 'Dr. Nastaran Amini',
  'دکتر پیمان فامیلی': 'Dr. Peyman Famili',
  'شقایق میرخانی': 'Shaghayegh Mirkhani',
  'ضخیم‌شدن دیواره برونش‌ها (bronchial wall thickening) در هر دو ریه.':
    'Bronchial wall thickening in both lungs.',
  'غضروف‌های لارنکس، تراشه و کارینا طبیعی.':
    'Laryngeal cartilages, trachea and carina are normal.',
  'مرکز آموزشی فیروزگر': 'Firouzgar Educational Center',
  '۸۶٪ پیش‌بینی': '86% predicted',
  '۸۵٪ پیش‌بینی': '85% predicted',
  'شهریور ۱۴۰۴': 'Shahrivar 1404',
  'تیر — مرداد ۱۴۰۵': 'Tir — Mordad 1405',
  'ستون تست': 'Test',
};

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (s: string) => string;
  n: (v: number | string) => string;
  jal: (s: string) => string;
  shamsi: (s: string) => string;
  greg: (s: string) => string;
}

const Ctx = createContext<LangCtx>({
  lang: 'fa',
  setLang: () => {},
  t: (s) => s,
  n: (v) => String(v),
  jal: (s) => s,
  shamsi: (s) => s,
  greg: (s) => s,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fa');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  const t = useCallback((s: string) => (lang === 'fa' ? s : (dict[s] ?? s)), [lang]);
  const n = useCallback(
    (v: number | string) => {
      const num = typeof v === 'number' ? v : Number(v);
      return Number.isFinite(num) ? num.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US') : String(v);
    },
    [lang],
  );
  const jal = useCallback((s: string) => (lang === 'fa' ? s : trDigits(s)), [lang]);
  const shamsi = useCallback((s: string) => {
    if (lang === 'fa') return s;
    let out = trDigits(s);
    for (const [k, v] of Object.entries(jMonths)) out = out.split(k).join(v);
    return out;
  }, [lang]);
  const greg = useCallback((s: string) => {
    if (lang === 'fa') return s;
    let out = trDigits(s);
    for (const [k, v] of Object.entries(gMonths)) out = out.split(k).join(v);
    return out;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t, n, jal, shamsi, greg }), [lang, t, n, jal, shamsi, greg]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  return useContext(Ctx);
}
