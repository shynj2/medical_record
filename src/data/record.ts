export type Category =
  | 'آزمایش'
  | 'تصویربرداری'
  | 'ویزیت'
  | 'بستری'
  | 'اقدام'
  | 'پاتولوژی'
  | 'دارو'
  | 'سایر';

export interface Person {
  name: string;
  nameEn: string;
  dob: string;
  dobGregorian: string;
  sex: string;
  nationalId: string;
  fileNumber: string;
  patientId: string;
  insurance: string;
  maritalStatus: string;
  height: string;
  weight: string;
  bmi: string;
  smoking: string;
  phone: string;
  city: string;
  bloodType: string;
  allergies: string;
  lastVisit: string;
  ageAtLastVisit: string;
  photo: string;
}

export const person: Person = {
  name: 'شقایق میرخانی',
  nameEn: 'SHAGHAYEGH MIRKHANI',
  dob: '۱۳۷۳/۰۲/۲۴',
  dobGregorian: '۱۴ مه ۱۹۹۴',
  sex: 'زن',
  nationalId: '۰۰۱۳۷۳۱۲۳۲',
  fileNumber: '۰۴–۵۷۳۶۱',
  patientId: '۰۰۲۰۳۶',
  insurance: 'تأمین اجتماعی — عادی',
  maritalStatus: 'متأهل',
  height: '۱۶۲ سانتی‌متر',
  weight: '۷۹ کیلوگرم',
  bmi: '۳۰٫۱ (چاقی درجه یک)',
  smoking: 'غیرسیگاری',
  phone: '۰۹۱۲••••۰۲۱',
  city: 'تهران',
  bloodType: 'ثبت‌نشده',
  allergies: 'حساسیت دارویی ثبت‌نشده',
  lastVisit: '۱۷ آذر ۱۴۰۵',
  ageAtLastVisit: '۳۲ سال',
  photo: '/assets/patient.jpg',
};

/* ------------------------------------------------------------------ */
/*  Documents                                                          */
/* ------------------------------------------------------------------ */

export interface DocFile {
  id: number;
  title: string;
  short: string;
  category: Category;
  date: string;
  gregorian: string;
  center: string;
  note?: string;
}

export const documents: DocFile[] = [
  { id: 1, title: 'گزارش تست متاکولین چلنج', short: 'متاکولین چلنج', category: 'آزمایش', date: '۱۴۰۵/۰۹/۱۷', gregorian: '۸ دسامبر ۲۰۲۶', center: 'مرکز ریه', note: 'افت ۱۹٫۶٪ در FEV1' },
  { id: 2, title: 'گزارش سی‌تی اسکن ریه و درخواست پزشک', short: 'CT ریه و نامه پزشک', category: 'تصویربرداری', date: '۱۴۰۵/۰۳/۲۸', gregorian: '۱۸ ژوئن ۲۰۲۶', center: 'مرکز آموزشی فیروزگر' },
  { id: 3, title: 'گزارش اسپیرومتری', short: 'اسپیرومتری', category: 'آزمایش', date: '۱۴۰۵/۰۹/۱۵', gregorian: '۶ دسامبر ۲۰۲۶', center: 'دکتر محمدرضا مسجدی' },
  { id: 4, title: 'آزمایشگاه قلهک — برگه ایمونولوژی', short: 'ایمونولوژی', category: 'آزمایش', date: '۱۴۰۵/۰۳/۱۱', gregorian: '۱ ژوئن ۲۰۲۶', center: 'آزمایشگاه قلهک' },
  { id: 5, title: 'گزارش HLA-B27 و HLA Typing', short: 'HLA-B27 / HLA Typing', category: 'آزمایش', date: '۱۴۰۵/۰۳/۲۷', gregorian: '۱۷ ژوئن ۲۰۲۶', center: 'آزمایشگاه قلهک' },
  { id: 6, title: 'آزمایشگاه قلهک — تکرار برگه ایمونولوژی', short: 'ایمونولوژی (۲)', category: 'آزمایش', date: '۱۴۰۵/۰۳/۱۱', gregorian: '۱ ژوئن ۲۰۲۶', center: 'آزمایشگاه قلهک' },
  { id: 7, title: 'بیوشیمی، آنزیم‌های کبدی و ایمونوگلوبولین‌ها', short: 'بیوشیمی و آنزیم‌ها', category: 'آزمایش', date: '۱۴۰۵/۰۳/۱۱', gregorian: '۱ ژوئن ۲۰۲۶', center: 'آزمایشگاه قلهک' },
  { id: 8, title: 'CBC، ESR، سرولوژی و هورمون', short: 'CBC و سرولوژی', category: 'آزمایش', date: '۱۴۰۵/۰۳/۱۱', gregorian: '۱ ژوئن ۲۰۲۶', center: 'آزمایشگاه قلهک' },
  { id: 9, title: 'پذیرش و برگ معاینه چشم', short: 'برگ معاینه چشم', category: 'ویزیت', date: '۱۴۰۴/۰۶/۲۹', gregorian: '۲۰ سپتامبر ۲۰۲۵', center: 'کلینیک چشم — دکتر آقایی' },
  { id: 10, title: 'آنالیز ادرار، ANA و ویتامین D', short: 'ادرار، ANA و ویتامین D', category: 'آزمایش', date: '۱۴۰۵/۰۳/۱۱', gregorian: '۱ ژوئن ۲۰۲۶', center: 'آزمایشگاه قلهک' },
  { id: 11, title: 'OCT ماکولا — چشم راست', short: 'OCT چشم راست (۱)', category: 'تصویربرداری', date: '۱۴۰۴/۰۶/۲۹', gregorian: '۲۰ سپتامبر ۲۰۲۵', center: 'Optovue — چشم راست' },
  { id: 12, title: 'OCT — تصویر چشم راست (۲)', short: 'OCT چشم راست (۲)', category: 'تصویربرداری', date: '۱۴۰۴/۰۶/۲۹', gregorian: '۲۰ سپتامبر ۲۰۲۵', center: 'Optovue — چشم راست' },
  { id: 13, title: 'گزارش فارسی سنجش تراکم استخوان (DXA)', short: 'DXA — گزارش فارسی', category: 'تصویربرداری', date: '۱۴۰۵/۰۵/۱۱', gregorian: '۲ اوت ۲۰۲۶', center: 'بیمارستان طالقانی' },
  { id: 14, title: 'سی‌تی اسکن سینوس‌های پارانازال و HRCT توراکس', short: 'CT سینوس و توراکس', category: 'تصویربرداری', date: '۱۴۰۵/۰۴/۱۸', gregorian: '۹ ژوئیه ۲۰۲۶', center: 'مرکز تصویربرداری توسکا' },
  { id: 15, title: 'CT لارنگو برونکوگرافی مجازی + ۳D', short: 'CT لارنگو برونکوگرافی', category: 'تصویربرداری', date: '۱۴۰۵/۰۴/۱۸', gregorian: '۹ ژوئیه ۲۰۲۶', center: 'مرکز تصویربرداری توسکا' },
  { id: 16, title: 'تصویر OCT چشم راست (۳)', short: 'OCT چشم راست (۳)', category: 'تصویربرداری', date: '۱۴۰۴/۰۶/۲۹', gregorian: '۲۰ سپتامبر ۲۰۲۵', center: 'Optovue — چشم راست' },
  { id: 17, title: 'گزارش پاتولوژی توده ملتحمه چشم راست', short: 'پاتولوژی ملتحمه', category: 'پاتولوژی', date: '۱۴۰۵/۰۷/۰۹', gregorian: '۳۰ سپتامبر ۲۰۲۶', center: 'بیمارستان محب کوثر' },
  { id: 18, title: 'خلاصه ترخیص اورژانس — برگه دست‌نویس (خوانایی محدود)', short: 'خلاصه ترخیص', category: 'بستری', date: '۱۴۰۵/۰۴/۳۱', gregorian: '۲۲ ژوئیه ۲۰۲۶', center: 'مرکز درمانی', note: 'بخشی از دست‌نویس ناخوانا؛ تاریخ پذیرش ۱۴۰۵/۰۴/۳۱' },
  { id: 19, title: 'DXA ستون فقرات کمری — جزئیات', short: 'DXA ستون فقرات', category: 'تصویربرداری', date: '۱۴۰۵/۰۵/۱۱', gregorian: '۲ اوت ۲۰۲۶', center: 'بیمارستان طالقانی' },
  { id: 20, title: 'DXA هیپ چپ — جزئیات', short: 'DXA هیپ چپ', category: 'تصویربرداری', date: '۱۴۰۵/۰۵/۱۱', gregorian: '۲ اوت ۲۰۲۶', center: 'بیمارستان طالقانی' },
  { id: 21, title: 'سونوگرافی شکم و لگن', short: 'سونوگرافی شکم و لگن', category: 'تصویربرداری', date: '۱۴۰۵/۰۷/۲۷', gregorian: '۱۹ اکتبر ۲۰۲۶', center: 'مرکز تصویربرداری' },
  { id: 22, title: 'خلاصه پرونده بستری — Unit Summary', short: 'خلاصه بستری', category: 'بستری', date: '۱۴۰۵/۰۸/۱۰', gregorian: '۱ نوامبر ۲۰۲۶', center: 'بیمارستان مسیح دانشوری' },
  { id: 23, title: 'فرم آموزش به بیمار و نسخه دارویی ترخیص', short: 'نسخه و آموزش ترخیص', category: 'دارو', date: '۱۴۰۵/۰۴/۳۱', gregorian: '۲۲ ژوئیه ۲۰۲۶', center: 'مرکز درمانی', note: 'دست‌نویس — نیازمند تأیید داروساز' },
  { id: 24, title: 'برگ پذیرش بستری', short: 'برگ پذیرش', category: 'بستری', date: '۱۴۰۵/۰۸/۰۱', gregorian: '۲۳ اکتبر ۲۰۲۶', center: 'بیمارستان مسیح دانشوری' },
  { id: 25, title: 'فرم آموزش ترخیص — صفحه ۲', short: 'آموزش ترخیص (۲)', category: 'دارو', date: '۱۴۰۵/۰۴/۳۱', gregorian: '۲۲ ژوئیه ۲۰۲۶', center: 'مرکز درمانی', note: 'دست‌نویس — نیازمند تأیید' },
  { id: 26, title: 'درخواست بررسی ANCA', short: 'درخواست ANCA', category: 'آزمایش', date: '۱۴۰۵/۰۳/۱۱', gregorian: '۱ ژوئن ۲۰۲۶', center: 'آزمایشگاه قلهک' },
  { id: 27, title: 'نامه و نسخه دست‌نویس پزشک', short: 'نسخه دست‌نویس', category: 'دارو', date: '۱۴۰۵/۰۳/۲۸', gregorian: '۱۸ ژوئن ۲۰۲۶', center: 'پزشک معالج', note: 'بازخوانی ناقص' },
  { id: 28, title: 'آنالیز ادرار و کشت — بستری', short: 'U/A و U/C بستری', category: 'آزمایش', date: '۱۴۰۵/۰۸/۰۴', gregorian: '۲۶ اکتبر ۲۰۲۶', center: 'آزمایشگاه مسیح دانشوری' },
  { id: 29, title: 'کشت ادرار و آنتی‌بیوگرام', short: 'آنتی‌بیوگرام ادرار', category: 'آزمایش', date: '۱۴۰۵/۰۸/۰۶', gregorian: '۲۸ اکتبر ۲۰۲۶', center: 'آزمایشگاه مسیح دانشوری' },
  { id: 30, title: 'عکس بالینی چشم راست — توده ملتحمه فوقانی', short: 'عکس بالینی چشم', category: 'تصویربرداری', date: '۱۴۰۴/۰۶/۲۹', gregorian: '۲۰ سپتامبر ۲۰۲۵', center: 'عکس بالینی بیمار', note: 'توده ۶٫۵×۵ میلی‌متر با عروق پرخون مطابق برگه معاینه؛ تاریخ دقیق عکس‌برداری نامشخص است.' },
  { id: 31, title: 'عکس بالینی نمای نزدیک — توده ملتحمه چشم راست', short: 'نمای نزدیک توده', category: 'تصویربرداری', date: '۱۴۰۴/۰۶/۲۹', gregorian: '۲۰ سپتامبر ۲۰۲۵', center: 'عکس بالینی بیمار', note: 'نمای نزدیک از ضایعه ملتحمه؛ تاریخ دقیق عکس‌برداری نامشخص است.' },
  { id: 32, title: 'فوندوسکوپی — مونتاژ تصاویر قاعده چشم', short: 'فوندوسکوپی', category: 'تصویربرداری', date: '۱۴۰۵/۰۴/۱۸', gregorian: '۹ ژوئیه ۲۰۲۶', center: 'مرکز تصویربرداری توسکا', note: 'مونتاژ تصاویر فوندوس از مرکز توسکا؛ تاریخ دقیق مشخص نیست و تفسیر تخصصی نیازمند نظر چشم‌پزشک است.' },
  { id: 33, title: 'فیلم CT سینوس‌های پارانازال (کرونال)', short: 'فیلم CT سینوس', category: 'تصویربرداری', date: '۱۴۰۵/۰۴/۱۸', gregorian: '۹ ژوئیه ۲۰۲۶', center: 'مرکز تصویربرداری توسکا', note: 'فیلم چاپی مرتبط با گزارش CT سینوس در همان تاریخ.' },
  { id: 34, title: 'فیلم HRCT توراکس (پنجره ریوی)', short: 'فیلم HRCT توراکس', category: 'تصویربرداری', date: '۱۴۰۵/۰۴/۱۸', gregorian: '۹ ژوئیه ۲۰۲۶', center: 'مرکز تصویربرداری توسکا', note: 'فیلم چاپی مرتبط با گزارش HRCT توراکس در همان تاریخ.' },
  { id: 35, title: 'بازسازی سه‌بعدی CT — نمایشگر DICOM', short: 'بازسازی ۳بعدی CT', category: 'تصویربرداری', date: '۱۴۰۵/۰۴/۱۸', gregorian: '۹ ژوئیه ۲۰۲۶', center: 'مرکز تصویربرداری توسکا', note: 'اسکرین‌شات نمایشگر تصاویر با مهر تاریخ ۱۴۰۵/۰۴/۱۸ — بازسازی سه‌بعدی لارنگوبرونکوگرافی.' },
  { id: 36, title: 'اسپیرومتری — منحنی‌ها و جداول', short: 'اسپیرومتری (گرافیک)', category: 'آزمایش', date: '۱۴۰۵/۰۹/۱۵', gregorian: '۶ دسامبر ۲۰۲۶', center: 'بیمارستان مسیح دانشوری — کلینیک PFT', note: 'نسخه گرافیکی همان تست اسپیرومتری؛ قد ۱۶۸ و وزن ۸۲ کیلوگرم در این برگه ثبت شده است.' },
  { id: 37, title: 'رادیوگرافی قفسه سینه (PA) و سینوس (Waters)', short: 'رادیوگرافی قفسه سینه و سینوس', category: 'تصویربرداری', date: '۱۴۰۵/۰۴/۱۸', gregorian: '۹ ژوئیه ۲۰۲۶', center: 'اسناد بیمار', note: 'تاریخ دقیق روی فیلم مشخص نیست؛ در مجموعه اسناد بیمار موجود است.' },
];

export const docSrc = (id: number) => `/assets/docs/${String(id).padStart(2, '0')}.jpg`;

/* ------------------------------------------------------------------ */
/*  Timeline                                                           */
/* ------------------------------------------------------------------ */

export interface TimelineEvent {
  id: string;
  date: string;
  gregorian: string;
  category: Category;
  title: string;
  summary: string;
  details?: string[];
  sourceIds: number[];
  important?: boolean;
}

export const timeline: TimelineEvent[] = [
  {
    id: 'methacholine',
    date: '۱۴۰۵/۰۹/۱۷',
    gregorian: '۸ دسامبر ۲۰۲۶',
    category: 'آزمایش',
    title: 'تست تحریکی متاکولین — افت ۱۹٫۶٪ FEV1',
    summary: 'پاسخ مرزی به متاکولین؛ افت FEV1 در دوز ۱۶ میلی‌گرم بر میلی‌لیتر به ۱۹٫۶٪ رسید (آستانه مثبت: ۲۰٪).',
    details: [
      'FEV1 پایه: ۲٫۵ لیتر (۸۵٪ پیش‌بینی‌شده) — FVC: ۳ لیتر (۸۵٪) — PEFR: ۶٫۳',
      'نسبت FEV1/FVC: ۸۳٪ — PEFR در دوز نهایی: ۵٫۶',
      'روند افت FEV1: پایه ۲٫۵ → دوز ۱: ۲٫۵ (۰٪) → دوز ۲: ۲٫۴ (−۴٪) → دوز ۴: ۲٫۳ (−۸٪) → دوز ۸: ۲٫۲ (−۱۲٪) → دوز ۱۶: ۲٫۰۱ (−۱۹٫۶٪)',
      'تفسیر: منفی مرزی (نزدیک به آستانه)؛ هم‌راستا با تشخیص بیماری راه هوایی و نیاز به پیگیری بالینی.',
    ],
    sourceIds: [1],
    important: true,
  },
  {
    id: 'spirometry',
    date: '۱۴۰۵/۰۹/۱۵',
    gregorian: '۶ دسامبر ۲۰۲۶',
    category: 'آزمایش',
    title: 'اسپیرومتری — الگوی طبیعی',
    summary: 'FEV1 برابر ۲٫۵ لیتر (۸۶٪ پیش‌بینی) و FVC برابر ۳ لیتر (۸۵٪)؛ نسبت FEV1/FVC ۸۳٪. SpO₂ ۹۵٪ و نبض ۸۰.',
    details: [
      'PEF: ۳۸۰ (۸۰٪ پیش‌بینی) — MVV: ۹۳ (۸۶٪)',
      'شاخص‌های پیش‌بینی‌شده: FVC ۳٫۵ / FEV1 ۲٫۹ / FEV1/FVC ۸۲٪',
      'قد ۱۶۲ سانتی‌متر، وزن ۷۹ کیلوگرم، غیرسیگاری',
      'پزشک: دکتر محمدرضا مسجدی — شماره ارجاع ۵۵۹۹۸',
    ],
    sourceIds: [3, 36],
  },
  {
    id: 'discharge-resp',
    date: '۱۴۰۵/۰۸/۱۰',
    gregorian: '۱ نوامبر ۲۰۲۶',
    category: 'بستری',
    title: 'ترخیص با وضعیت پایدار',
    summary: 'پایان بستری ده‌روزه در بخش ریه؛ وضعیت عمومی پایدار و توصیه به پیگیری در درمانگاه ریه و زنان.',
    details: [
      'توصیه ترخیص: مراجعه به درمانگاه ریه، پیگیری مالاریا راش و مراجعه به درمانگاه زنان',
      'درمان آنتی‌بیوتیکی بر اساس آنتی‌بیوگرام و ادامه مراقبت سرپایی',
      'لازم به ذکر است در سونوگرافی، رویت‌نشدن ساک حاملگی احتمالاً با سقط اخیر مرتبط است.',
    ],
    sourceIds: [22, 24],
    important: true,
  },
  {
    id: 'urine-culture',
    date: '۱۴۰۵/۰۸/۰۶',
    gregorian: '۲۸ اکتبر ۲۰۲۶',
    category: 'آزمایش',
    title: 'کشت ادرار — کلبسیلا پنومونیه',
    summary: 'کلبسیلا پنومونیه؛ حساس به آمیکاسین و جنتامایسین و مقاوم به سفوتاکسیم، سفتازیدیم، سفتریاکسون، سیپروفلوکساسین و ایمپی‌نم.',
    details: [
      'حساس: Amikacin، Gentamicin',
      'مقاوم: Cefotaxime، Ceftazidime، Ceftriaxone، Ciprofloxacin، Imipenem',
      'توصیه: انتخاب آنتی‌بیوتیک هدفمند توسط پزشک معالج.',
    ],
    sourceIds: [28, 29],
    important: true,
  },
  {
    id: 'urine-analysis',
    date: '۱۴۰۵/۰۸/۰۴',
    gregorian: '۲۶ اکتبر ۲۰۲۶',
    category: 'آزمایش',
    title: 'آنالیز ادرار — پروتئین ادرار ۲+ و نیتریت مثبت',
    summary: 'پروتئین ادرار ۲+، نیتریت مثبت، WBC ۱۸–۲۰ و باکتری فراوان؛ الگوی سازگار با عفونت ادراری.',
    details: [
      'رنگ زرد، کدورت نیمه‌شفاف، وزن مخصوص ۱٫۰۲۰، pH ۶',
      'نیتریت: مثبت — WBC: ۱۸–۲۰ /hpF — RBC: ۱–۲',
      'اپیتلیوم ۳–۴، موکوس منفی، باکتری: Many',
    ],
    sourceIds: [28],
  },
  {
    id: 'admission-resp',
    date: '۱۴۰۵/۰۸/۰۱',
    gregorian: '۲۳ اکتبر ۲۰۲۶',
    category: 'بستری',
    title: 'بستری در بیمارستان مسیح دانشوری',
    summary: 'پذیرش با تنگی نفس و بدن‌درد، علائم شبه‌آنفلوانزا و سابقه سقط اخیر. تشخیص نهایی: حمله آسم / بیماری راه هوایی (AWD).',
    details: [
      'تاریخ پذیرش: ۱۴۰۵/۰۸/۰۱ ساعت ۱۶:۲۰ — ترخیص: ۱۴۰۵/۰۸/۱۰ ساعت ۱۲:۰۲',
      'اقدامات: سونوگرافی شکم و لگن، گرافی ریه، بررسی مارکرهای التهابی و انعقادی، درمان آنتی‌بیوتیکی، آزمایشات روتین، اسمیر و کشت خلط',
      'نتایج خلاصه: CRP ۴، Na ۱۳۷، K ۳٫۷، R:CR ۰٫۸، U/A نرمال؛ کشت خلط URF+1 و کشت ادرار E. coli (بر اساس خلاصه بستری)',
      'شرایط ترخیص: پایدار (Stable)',
    ],
    sourceIds: [22, 24],
    important: true,
  },
  {
    id: 'sonography',
    date: '۱۴۰۵/۰۷/۲۷',
    gregorian: '۱۹ اکتبر ۲۰۲۶',
    category: 'تصویربرداری',
    title: 'سونوگرافی شکم و لگن',
    summary: 'کبد، کیسه صفرا، کلیه‌ها، طحال، لوزالمعده و مثانه با اندازه و اکوی طبیعی؛ رحم و تخمدان‌ها طبیعی. ساک حاملگی رویت نشد.',
    details: [
      'بدون سنگ یا اتساع مجاری صفراوی و ادراری',
      'بدون مایع آزاد در شکم',
      'عدم رویت ساک حاملگی — هم‌راستا با سابقه سقط اخیر',
    ],
    sourceIds: [21],
  },
  {
    id: 'pathology',
    date: '۱۴۰۵/۰۷/۰۹',
    gregorian: '۳۰ سپتامبر ۲۰۲۶',
    category: 'پاتولوژی',
    title: 'پاتولوژی — شوانوم ملتحمه چشم راست',
    summary: 'توده برداشته‌شده از ملتحمه فوقانی چشم راست: تومور دوک‌سل بدون فعالیت میتوز، سازگار با شوانوم (Schwannoma) خوش‌خیم.',
    details: [
      'نمونه: بافت نرم قهوه‌ای‌روشن، ابعاد ۰٫۸ × ۰٫۵ × ۰٫۲ سانتی‌متر؛ ناحیه کرم‌رنگ ۰٫۵ سانتی‌متر در مقاطع',
      'تشخیص: Upper right conjunctival lesion, excision — Mitotically inactive spindle cell tumor consistent with Schwannoma',
      'پاتولوژیست‌ها: دکتر زیاری، دکتر فیروزی، دکتر شایان‌فر، دکتر صداقتی',
    ],
    sourceIds: [17],
    important: true,
  },
  {
    id: 'pathology-sample',
    date: '۱۴۰۵/۰۷/۰۷',
    gregorian: '۲۸ سپتامبر ۲۰۲۶',
    category: 'اقدام',
    title: 'پذیرش نمونه بافت ملتحمه چشم راست',
    summary: 'ارسال نمونه اکسیزیون توده ملتحمه فوقانی راست به پاتولوژی بیمارستان محب کوثر.',
    details: [
      'شماره پاتولوژی: ۱۲۱–۰۴–۰۱۷۶۲ — کد پذیرش: ۱۶۲۴۴۱۳',
      'پزشک ارسال‌کننده: دکتر آقایی — بخش چشم',
    ],
    sourceIds: [17],
  },
  {
    id: 'dxa',
    date: '۱۴۰۵/۰۵/۱۱',
    gregorian: '۲ اوت ۲۰۲۶',
    category: 'تصویربرداری',
    title: 'سنجش تراکم استخوان — طبیعی',
    summary: 'DXA ستون فقرات کمری و هیپ چپ: BMD در محدوده طبیعی و ریسک شکستگی غیرافزایشی. T-score کل هیپ چپ −۰٫۵ و ستون فقرات ۰٫۱.',
    details: [
      'ستون فقرات: L1 0.955 / L2 0.994 / L3 1.059 / L4 1.200 — Total 1.055 g/cm² (T-score 0.1, Z-score 0.1)',
      'هیپ چپ: Neck 0.855 (T 0.1) — Total 0.882 (T −0.5, Z −0.4)',
      'تفسیر: WHO Classification: Normal — Fracture Risk: Not increased',
    ],
    sourceIds: [13, 19, 20],
  },
  {
    id: 'discharge-form',
    date: '۱۴۰۵/۰۴/۳۱',
    gregorian: '۲۲ ژوئیه ۲۰۲۶',
    category: 'اقدام',
    title: 'فرم آموزش بیمار و نسخه ترخیص',
    summary: 'فرم ترخیص با نسخه دارویی دست‌نویس و توصیه‌های مراقبت پس از ترخیص. بخش و تشخیص در سند به‌طور کامل خوانا نیست.',
    details: [
      'تاریخ پذیرش در فرم: ۱۴۰۵/۰۴/۳۱ ساعت ۱۸:۲۳',
      'توصیه‌ها: مصرف منظم داروها، پیگیری علائم هشدار و مراجعه مجدد',
      'داروهای نسخه‌ای نیازمند بازخوانی و تأیید داروساز هستند.',
    ],
    sourceIds: [18, 23, 25],
  },
  {
    id: 'ct-sinus-thorax',
    date: '۱۴۰۵/۰۴/۱۸',
    gregorian: '۹ ژوئیه ۲۰۲۶',
    category: 'تصویربرداری',
    title: 'CT سینوس و HRCT توراکس',
    summary: 'سینوزیت مزمن با تغییرات التهابی حاد به‌ویژه در سینوس ماگزیلاری چپ، انحراف سپتوم و انسداد OMC؛ در ریه برونشیت خفیف و ضایعه ۱۵×۱۰ میلی‌متر در پستان چپ.',
    details: [
      'سینوس‌ها: انحراف سپتوم به راست و چپ، تغییرات پس از توربینکتومی میانی دوطرفه، اوپاسیفیکاسیون تقریباً کامل سینوس فرونتال چپ، تغییرات التهابی اتموئید و ماگزیلاری دوطرفه، ترشحات هایپردنس در سینوس‌ها',
      'تفسیر: chronic sinusitis with new inflammatory changes especially in left maxillary sinus — obliteration of both OMCs',
      'توراکس: آتلکتازی نواری در قاعده ریه چپ، ضخیم‌شدن خفیف دیواره برونش‌ها به‌نفع برونشیت خفیف، بدون توده/کانسولیداسیون/لنفادنوپاتی مؤثر',
      'یافته اتفاقی: ضایعه مشخص ۱۵×۱۰ میلی‌متر در بخش داخلی پستان چپ — نیازمند ارزیابی تکمیلی',
    ],
    sourceIds: [14, 33, 34, 37],
    important: true,
  },
  {
    id: 'ct-laryngo',
    date: '۱۴۰۵/۰۴/۱۸',
    gregorian: '۹ ژوئیه ۲۰۲۶',
    category: 'تصویربرداری',
    title: 'CT لارنگوبرونکوگرافی مجازی + ۳D',
    summary: 'بدون تنگی یا استنوز در لارنکس، تراشه و برونش‌های اصلی. بزرگی لوزه‌های زبانی دوطرفه با تنگی راه هوایی در سطح اوروفارنکس.',
    details: [
      'بزرگی لوزه زبانی راست ۲۰×۱۸ میلی‌متر و چپ ۲۱×۱۷ میلی‌متر',
      'اوروفارنکس و قاعده زبان طبیعی — سینوس‌های پیریفورم، چین‌های آری‌اپیگلوت، سوپراگلوت، گلوت و ساب‌گلوت طبیعی',
      'غضروف‌های لارنکس، تراشه و کارینا طبیعی',
    ],
    sourceIds: [15, 35],
    important: true,
  },
  {
    id: 'ct-chest',
    date: '۱۴۰۵/۰۳/۲۸',
    gregorian: '۱۸ ژوئن ۲۰۲۶',
    category: 'تصویربرداری',
    title: 'سی‌تی اسکن اسپیرال ریه',
    summary: 'ضخیم‌شدن دیواره برونش‌ها مطرح‌کننده درجه‌ای از بیماری انسدادی راه هوایی؛ بدون توده، کانسولیداسیون، مایع پلور یا لنفادنوپاتی.',
    details: [
      'برونشیال wall thickening در هر دو ریه',
      'بدون کدورت غیرطبیعی، بدون اتساع غیرطبیعی عروق، بدون مایع پلور',
      'بدون آدنوپاتی مدیاستن یا توده؛ قفسه سینه استخوانی طبیعی',
      'ارجاع: دکتر پیمان فامیلی — تاریخ درخواست ۱۴۰۵/۰۳/۲۸',
    ],
    sourceIds: [2],
  },
  {
    id: 'hla',
    date: '۱۴۰۵/۰۳/۲۷',
    gregorian: '۱۷ ژوئن ۲۰۲۶',
    category: 'آزمایش',
    title: 'گزارش HLA-B27 و HLA Typing',
    summary: 'HLA-B27 منفی؛ بررسی آلل‌های HLA-B*07/08/51/52/57 نیز منفی گزارش شد.',
    details: [
      'روش: HLA-B*27: AS-PCR — نمونه: خون محیطی',
      'نتیجه HLA-B27: Negative',
      'ارجاع: بیمارستان فیروزگر — دریافت نمونه ۱۴۰۵/۰۳/۲۳',
    ],
    sourceIds: [5, 6],
  },
  {
    id: 'hla-sample',
    date: '۱۴۰۵/۰۳/۲۳',
    gregorian: '۱۳ ژوئن ۲۰۲۶',
    category: 'آزمایش',
    title: 'دریافت نمونه مولکولی HLA-B27',
    summary: 'نمونه خون برای بررسی HLA-B*27 به روش AS-PCR در آزمایشگاه قلهک دریافت شد.',
    sourceIds: [5],
  },
  {
    id: 'labs-panel',
    date: '۱۴۰۵/۰۳/۱۱',
    gregorian: '۱ ژوئن ۲۰۲۶',
    category: 'آزمایش',
    title: 'پنل جامع آزمایشگاهی — قلهک',
    summary: 'هموگلوبین و پلاکت نرمال، MCV/MCH پایین، ESR ۱۵، CRP ۷ (نرمال). اتوآنتی‌بادی‌های ANA، ANCA، Anti-CCP، Anti-dsDNA و HLA-B27 منفی. ویتامین D مرزی و کلسیم پایین.',
    details: [
      'هماتولوژی: WBC 10.6 (بالا)، Hb 13.1، Plt 413، MCV 76.1 (پایین)، MCH 24.5 (پایین)',
      'بیوشیمی: Cr 0.9، AST 12، ALT 12، ALP 219، LDH 291، Ca 8.1 (پایین)، CRP 7.0',
      'ایمونولوژی: ANA 2.81 (منفی)، C-ANCA 0.9، P-ANCA 5.9، Anti-dsDNA 11.0، Anti-CCP 3.52',
      'ویتامین D: 30.0 ng/mL (ناکافی) — TSH 3.86 طبیعی — ادرار: وزن مخصوص 1.030',
    ],
    sourceIds: [4, 6, 7, 8, 10, 26],
    important: true,
  },
  {
    id: 'hla-request',
    date: '۱۴۰۵/۰۲/۱۳',
    gregorian: '۳ مه ۲۰۲۶',
    category: 'آزمایش',
    title: 'درخواست بررسی HLA-B27',
    summary: 'درخواست و نمونه‌گیری HLA-B27 توسط دکتر نسترن امینی؛ گزارش اولیه ۱۴۰۵/۰۲/۱۳ و گزارش مولکولی ۱۴۰۵/۰۳/۲۷.',
    sourceIds: [4, 5, 8],
  },
  {
    id: 'eye-exam',
    date: '۱۴۰۴/۰۶/۲۹',
    gregorian: '۲۰ سپتامبر ۲۰۲۵',
    category: 'ویزیت',
    title: 'معاینه چشم و OCT — توده ملتحمه راست',
    summary: 'توده ۶٫۵×۵ میلی‌متر در ملتحمه فوقانی چشم راست با عروق پرخون؛ حدت بینایی راست ۹/۱۰ و چپ ۱۰/۱۰. سایر اجزای معاینه طبیعی.',
    details: [
      'شکایت: درد چشم — تشخیص اولیه: توده ملتحمه',
      'سابقه: آسم تحت درمان؛ خشکی چشم',
      'معاینه: Fissure، Lid، Pupil و Lacrimal طبیعی — CONJ راست توده ۶٫۵×۵ میلی‌متر با عروق پرخون',
      'پزشک معالج: دکتر حسین آقایی — کلینیک قرنیه',
      'OCT ماکولا چشم راست در همان تاریخ انجام شد.',
    ],
    sourceIds: [9, 11, 12, 16, 30, 31],
    important: true,
  },
];

/* ------------------------------------------------------------------ */
/*  Problems                                                           */
/* ------------------------------------------------------------------ */

export interface Problem {
  id: string;
  title: string;
  titleEn: string;
  status: 'فعال' | 'تحت پیگیری' | 'حل‌شده' | 'خوش‌خیم';
  since: string;
  detail: string;
  severity: 'high' | 'medium' | 'low';
  sourceIds: number[];
}

export const problems: Problem[] = [
  {
    id: 'asthma',
    title: 'آسم / بیماری راه هوایی (AWD)',
    titleEn: 'Asthma / Airway Disease',
    status: 'فعال',
    since: '۱۴۰۵/۰۳/۲۸',
    detail: 'بستری با حمله آسم در آبان ۱۴۰۵؛ CT: ضخیم‌شدن دیواره برونش. اسپیرومتری طبیعی، متاکولین با افت ۱۹٫۶٪ (منفی مرزی).',
    severity: 'high',
    sourceIds: [1, 2, 3, 22],
  },
  {
    id: 'sinusitis',
    title: 'سینوزیت مزمن با تشدید حاد',
    titleEn: 'Chronic Rhinosinusitis',
    status: 'فعال',
    since: '۱۴۰۵/۰۴/۱۸',
    detail: 'اوپاسیفیکاسیون تقریباً کامل فرونتال چپ، درگیری اتموئید و ماگزیلاری دوطرفه، انسداد OMC و انحراف سپتوم؛ سابقه توربینکتومی.',
    severity: 'medium',
    sourceIds: [14],
  },
  {
    id: 'conjunctival-tumor',
    title: 'شوانوم ملتحمه چشم راست — پس از اکسیزیون',
    titleEn: 'Conjunctival Schwannoma, excised',
    status: 'خوش‌خیم',
    since: '۱۴۰۴/۰۶/۲۹',
    detail: 'توده ۶٫۵×۵ میلی‌متر ملتحمه فوقانی راست؛ پاتولوژی ۱۴۰۵/۰۷/۰۹: تومور دوک‌سل بدون میتوز سازگار با شوانوم خوش‌خیم.',
    severity: 'medium',
    sourceIds: [9, 17],
  },
  {
    id: 'uti',
    title: 'عفونت ادراری با کلبسیلا پنومونیه',
    titleEn: 'Klebsiella UTI',
    status: 'حل‌شده',
    since: '۱۴۰۵/۰۸/۰۴',
    detail: 'پروتئین ۲+ و نیتریت مثبت؛ کشت مثبت برای کلبسیلا. حساس به آمیکاسین/جنتامایسین و مقاوم به چند سفالوسپورین و سیپروفلوکساسین.',
    severity: 'high',
    sourceIds: [28, 29],
  },
  {
    id: 'miscarriage',
    title: 'سابقه سقط اخیر',
    titleEn: 'Recent pregnancy loss',
    status: 'تحت پیگیری',
    since: '۱۴۰۵/۰۸/۰۱',
    detail: 'در بستری آبان ۱۴۰۵ سابقه سقط اخیر ثبت شده؛ سونوگرافی ساک حاملگی را رویت نکرد. توصیه پیگیری در درمانگاه زنان.',
    severity: 'high',
    sourceIds: [21, 22],
  },
  {
    id: 'breast-lesion',
    title: 'ضایعه ۱۵×۱۰ میلی‌متر پستان چپ',
    titleEn: 'Incidental breast lesion',
    status: 'تحت پیگیری',
    since: '۱۴۰۵/۰۴/۱۸',
    detail: 'یافته اتفاقی HRCT توراکس در بخش داخلی پستان چپ؛ نیازمند سونوگرافی پستان و ارزیابی تخصصی.',
    severity: 'high',
    sourceIds: [14],
  },
  {
    id: 'lingual-tonsils',
    title: 'بزرگی لوزه‌های زبانی و تنگی اوروفارنکس',
    titleEn: 'Lingual tonsillar hypertrophy',
    status: 'تحت پیگیری',
    since: '۱۴۰۵/۰۴/۱۸',
    detail: 'لوزه زبانی راست ۲۰×۱۸ و چپ ۲۱×۱۷ میلی‌متر با تنگی راه هوایی در سطح اوروفارنکس؛ بدون تنگی لارنکس یا تراشه.',
    severity: 'medium',
    sourceIds: [15],
  },
  {
    id: 'vitd',
    title: 'کمبود ویتامین D و هیپوکلسمی خفیف',
    titleEn: 'Vitamin D insufficiency',
    status: 'تحت پیگیری',
    since: '۱۴۰۵/۰۳/۱۱',
    detail: 'ویتامین D برابر ۳۰ ng/mL (ناکافی) و کلسیم ۸٫۱ mg/dL؛ تراکم استخوان طبیعی. نیازمند مکمل و پیگیری.',
    severity: 'low',
    sourceIds: [7, 10, 13],
  },
  {
    id: 'microcytosis',
    title: 'MCV/MCH پایین با هموگلوبین نرمال',
    titleEn: 'Microcytic indices',
    status: 'تحت پیگیری',
    since: '۱۴۰۵/۰۳/۱۱',
    detail: 'MCV 76.1 fL و MCH 24.5 pg با Hb 13.1 g/dL؛ بررسی آهن/فریتین و علل ارثی میکروسیتوز توصیه می‌شود.',
    severity: 'low',
    sourceIds: [8],
  },
];

/* ------------------------------------------------------------------ */
/*  Labs                                                              */
/* ------------------------------------------------------------------ */

export type Flag = 'normal' | 'high' | 'low' | 'negative' | 'positive' | 'borderline';

export interface LabTest {
  name: string;
  value: string;
  unit: string;
  ref: string;
  flag: Flag;
}

export interface LabGroup {
  title: string;
  titleEn: string;
  tests: LabTest[];
}

export interface LabPanel {
  id: string;
  title: string;
  date: string;
  gregorian: string;
  lab: string;
  doctor: string;
  sourceIds: number[];
  groups: LabGroup[];
  note?: string;
}

export const labPanels: LabPanel[] = [
  {
    id: 'cbc',
    title: 'هماتولوژی، سرولوژی و هورمون',
    date: '۱۴۰۵/۰۳/۱۱',
    gregorian: '۱ ژوئن ۲۰۲۶',
    lab: 'آزمایشگاه قلهک',
    doctor: 'دکتر نسترن امینی',
    sourceIds: [8],
    groups: [
      {
        title: 'شمارش خون کامل (CBC & Diff)',
        titleEn: 'Hematology',
        tests: [
          { name: 'WBC', value: '10.6', unit: '×1000/mm³', ref: '4.0–10.0', flag: 'high' },
          { name: 'RBC', value: '5.34', unit: '×1000/mm³', ref: '4.5–6.3', flag: 'normal' },
          { name: 'Hb', value: '13.1', unit: 'g/dL', ref: '12–16', flag: 'normal' },
          { name: 'Hct', value: '40.6', unit: '%', ref: '36–46', flag: 'normal' },
          { name: 'MCV', value: '76.1', unit: 'fL', ref: '77–97', flag: 'low' },
          { name: 'MCH', value: '24.5', unit: 'pg', ref: '26–32', flag: 'low' },
          { name: 'MCHC', value: '32.3', unit: 'g/dL', ref: '32–36', flag: 'normal' },
          { name: 'Platelet', value: '413', unit: '×1000/mm³', ref: '140–440', flag: 'normal' },
          { name: 'RDW', value: '14', unit: '%', ref: '11.7–15', flag: 'normal' },
          { name: 'PDW', value: '11.7', unit: 'fL', ref: '—', flag: 'normal' },
          { name: 'MPV', value: '11.7', unit: 'fL', ref: '—', flag: 'normal' },
          { name: 'P-LCR', value: '39.1', unit: '%', ref: '—', flag: 'normal' },
          { name: 'Neutrophils (Segment)', value: '56.6', unit: '%', ref: '40–75', flag: 'normal' },
          { name: 'Lymphocytes', value: '30', unit: '%', ref: '20–40', flag: 'normal' },
          { name: 'Mixed', value: '13.4', unit: '%', ref: '—', flag: 'normal' },
        ],
      },
      {
        title: 'ESR',
        titleEn: 'Erythrocyte Sedimentation Rate',
        tests: [{ name: 'ESR — 1 hour', value: '15', unit: 'mm/hr', ref: 'زن < 20', flag: 'normal' }],
      },
      {
        title: 'سرولوژی',
        titleEn: 'Serology',
        tests: [
          { name: '2ME Wright IgG', value: 'Negative', unit: 'Titer', ref: 'Negative', flag: 'negative' },
          { name: 'Wright', value: 'Negative', unit: 'Titer', ref: 'Negative', flag: 'negative' },
        ],
      },
      {
        title: 'هورمون',
        titleEn: 'Hormone',
        tests: [
          { name: 'TSH', value: '3.86', unit: 'mIU/mL', ref: '0.3–5.1', flag: 'normal' },
          { name: 'Anti-ds DNA', value: '11.0', unit: 'IU/mL', ref: 'Negative < 100', flag: 'negative' },
          { name: 'Anti-CCP', value: '3.52', unit: 'AU/mL', ref: 'Negative < 5', flag: 'negative' },
          { name: 'Anti-PR3 (ELISA)', value: '0.9', unit: 'U/mL', ref: 'Negative < 12', flag: 'negative' },
          { name: 'Anti-MPO (ELISA)', value: '5.9', unit: 'U/mL', ref: 'Negative < 12', flag: 'negative' },
        ],
      },
    ],
  },
  {
    id: 'biochem',
    title: 'بیوشیمی و آنزیم‌های کبدی',
    date: '۱۴۰۵/۰۳/۱۱',
    gregorian: '۱ ژوئن ۲۰۲۶',
    lab: 'آزمایشگاه قلهک',
    doctor: 'دکتر نسترن امینی',
    sourceIds: [7],
    groups: [
      {
        title: 'بیوشیمی',
        titleEn: 'Biochemistry',
        tests: [
          { name: 'Creatinine', value: '0.9', unit: 'mg/dL', ref: '0.6–1.1', flag: 'normal' },
          { name: 'SGOT (AST)', value: '12', unit: 'U/L', ref: 'تا 31', flag: 'normal' },
          { name: 'SGPT (ALT)', value: '12', unit: 'U/L', ref: 'تا 34', flag: 'normal' },
          { name: 'Alk. Phosphatase', value: '219', unit: 'U/L', ref: 'بزرگسال < 306', flag: 'normal' },
          { name: 'LDH', value: '291', unit: 'U/L', ref: '< 1103', flag: 'normal' },
          { name: 'CRP Quantitative', value: '7.0', unit: 'mg/L', ref: 'تا 10', flag: 'normal' },
        ],
      },
      {
        title: 'ایمونوگلوبولین‌ها و کلسیم',
        titleEn: 'Inorganic / Immunology',
        tests: [
          { name: 'Serum Ca', value: '8.1', unit: 'mg/dL', ref: '8.5–10.5', flag: 'low' },
          { name: 'C3', value: '110', unit: 'mg/dl', ref: '90–180', flag: 'normal' },
          { name: 'C4', value: '32', unit: 'mg/dl', ref: '10–40', flag: 'normal' },
        ],
      },
    ],
  },
  {
    id: 'urine',
    title: 'آنالیز ادرار، ANA و ویتامین D',
    date: '۱۴۰۵/۰۳/۱۱',
    gregorian: '۱ ژوئن ۲۰۲۶',
    lab: 'آزمایشگاه قلهک',
    doctor: 'دکتر نسترن امینی',
    sourceIds: [10],
    groups: [
      {
        title: 'آنالیز کامل ادرار',
        titleEn: 'Complete Urine Analysis',
        tests: [
          { name: 'Color', value: 'Yellow', unit: '—', ref: 'Yellow', flag: 'normal' },
          { name: 'Appearance', value: 'Semi Clear', unit: '—', ref: 'Clear', flag: 'normal' },
          { name: 'Specific Gravity', value: '1.030', unit: '—', ref: '1.003–1.029', flag: 'high' },
          { name: 'pH', value: '5', unit: '—', ref: '5.0–6.0', flag: 'normal' },
          { name: 'Protein', value: 'Negative', unit: '—', ref: 'Negative', flag: 'negative' },
          { name: 'Glucose', value: 'Negative', unit: '—', ref: 'Negative', flag: 'negative' },
          { name: 'Ketone', value: 'Negative', unit: '—', ref: 'Negative', flag: 'negative' },
          { name: 'Blood', value: 'Negative', unit: '—', ref: 'Negative', flag: 'negative' },
          { name: 'Nitrite', value: 'Negative', unit: '—', ref: 'Negative', flag: 'negative' },
          { name: 'Bilirubin', value: 'Negative', unit: '—', ref: 'Negative', flag: 'negative' },
          { name: 'WBC', value: '4–6', unit: '/hpF', ref: '0–1', flag: 'high' },
          { name: 'RBC', value: '0–1', unit: '/hpF', ref: '0–1', flag: 'normal' },
          { name: 'Epithelial Cells', value: '6–8', unit: '/hpF', ref: '0–1', flag: 'high' },
          { name: 'Bacteria', value: 'Few', unit: '—', ref: 'Negative', flag: 'borderline' },
          { name: 'Mucus', value: 'Few', unit: '—', ref: 'Negative', flag: 'borderline' },
          { name: 'Crystal', value: 'Rare', unit: '—', ref: 'Negative', flag: 'borderline' },
          { name: 'Cast', value: '—', unit: '—', ref: 'Negative', flag: 'normal' },
        ],
      },
      {
        title: 'ایمونولوژی و ویتامین‌ها',
        titleEn: 'Immunology & Vitamins',
        tests: [
          { name: 'ANA', value: '2.81', unit: 'U/mL', ref: 'Negative < 8', flag: 'negative' },
          { name: 'Hydroxy Vitamin D', value: '30.0', unit: 'ng/mL', ref: 'Sufficient 31–70', flag: 'borderline' },
          { name: 'C-ANCA', value: '0.9', unit: 'U/ml', ref: 'Negative < 12', flag: 'negative' },
          { name: 'P-ANCA', value: '5.9', unit: 'U/ml', ref: 'Negative < 12', flag: 'negative' },
        ],
      },
    ],
  },
  {
    id: 'hla-panel',
    title: 'HLA-B27 و HLA Typing',
    date: '۱۴۰۵/۰۳/۲۷',
    gregorian: '۱۷ ژوئن ۲۰۲۶',
    lab: 'آزمایشگاه قلهک — بخش ژنتیک',
    doctor: 'ارجاع: بیمارستان فیروزگر',
    sourceIds: [5],
    note: 'روش AS-PCR روی DNA استخراج‌شده از خون محیطی.',
    groups: [
      {
        title: 'HLA-B27',
        titleEn: 'Ankylosing Spondylitis Marker',
        tests: [{ name: 'HLA-B27', value: 'Negative', unit: '—', ref: 'Negative', flag: 'negative' }],
      },
      {
        title: 'HLA-B Typing',
        titleEn: 'Molecular Genetics',
        tests: [
          { name: 'HLA-B*07', value: 'Negative', unit: '—', ref: '—', flag: 'negative' },
          { name: 'HLA-B*08', value: 'Negative', unit: '—', ref: '—', flag: 'negative' },
          { name: 'HLA-B*27', value: 'Negative', unit: '—', ref: '—', flag: 'negative' },
          { name: 'HLA-B*51', value: 'Negative', unit: '—', ref: '—', flag: 'negative' },
          { name: 'HLA-B*52', value: 'Negative', unit: '—', ref: '—', flag: 'negative' },
          { name: 'HLA-B*57', value: 'Negative', unit: '—', ref: '—', flag: 'negative' },
        ],
      },
    ],
  },
  {
    id: 'uti-labs',
    title: 'آنالیز و کشت ادرار — بستری',
    date: '۱۴۰۵/۰۸/۰۴',
    gregorian: '۲۶ اکتبر ۲۰۲۶',
    lab: 'آزمایشگاه بیمارستان مسیح دانشوری',
    doctor: 'درخواست‌کننده: پزشک معالج',
    sourceIds: [28, 29],
    groups: [
      {
        title: 'آنالیز ادرار',
        titleEn: 'Urine Analysis',
        tests: [
          { name: 'Color', value: 'Yellow', unit: '—', ref: 'Yellow', flag: 'normal' },
          { name: 'Appearance', value: 'Semi Turbid', unit: '—', ref: 'Clear', flag: 'borderline' },
          { name: 'Specific Gravity', value: '1.020', unit: '—', ref: '1.003–1.029', flag: 'normal' },
          { name: 'pH', value: '6', unit: '—', ref: '5.0–6.0', flag: 'normal' },
          { name: 'Protein', value: '2+', unit: '—', ref: 'Negative', flag: 'positive' },
          { name: 'Glucose / Ketone / Bilirubin', value: 'Negative', unit: '—', ref: 'Negative', flag: 'negative' },
          { name: 'Nitrite', value: 'Positive', unit: '—', ref: 'Negative', flag: 'positive' },
          { name: 'Leukocyte', value: 'Negative', unit: '—', ref: 'Negative', flag: 'negative' },
          { name: 'Blood / Hb', value: 'Negative', unit: '—', ref: 'Negative', flag: 'negative' },
          { name: 'WBC', value: '18–20', unit: '/hpF', ref: '0–1', flag: 'high' },
          { name: 'RBC', value: '1–2', unit: '/hpF', ref: '0–1', flag: 'high' },
          { name: 'Epithelial Cells', value: '3–4', unit: '/hpF', ref: '0–1', flag: 'high' },
          { name: 'Bacteria', value: 'Many', unit: '—', ref: 'Negative', flag: 'positive' },
        ],
      },
      {
        title: 'کشت ادرار و آنتی‌بیوگرام',
        titleEn: 'Urine Culture & Antibiogram',
        tests: [
          { name: 'Culture', value: 'Klebsiella pneumoniae', unit: '—', ref: 'No growth', flag: 'positive' },
          { name: 'Amikacin', value: 'Sensitive', unit: '—', ref: '—', flag: 'negative' },
          { name: 'Gentamicin', value: 'Sensitive', unit: '—', ref: '—', flag: 'negative' },
          { name: 'Cefotaxime', value: 'Resistant', unit: '—', ref: '—', flag: 'positive' },
          { name: 'Ceftazidime', value: 'Resistant', unit: '—', ref: '—', flag: 'positive' },
          { name: 'Ceftriaxone', value: 'Resistant', unit: '—', ref: '—', flag: 'positive' },
          { name: 'Ciprofloxacin', value: 'Resistant', unit: '—', ref: '—', flag: 'positive' },
          { name: 'Imipenem', value: 'Resistant', unit: '—', ref: '—', flag: 'positive' },
        ],
      },
    ],
  },
  {
    id: 'admission-labs',
    title: 'آزمایش‌های خلاصه بستری',
    date: '۱۴۰۵/۰۸/۰۱',
    gregorian: '۲۳ اکتبر ۲۰۲۶',
    lab: 'بیمارستان مسیح دانشوری',
    doctor: 'پزشک معالج',
    sourceIds: [22],
    note: 'مقادیر مندرج در خلاصه پرونده بستری؛ مرجع توسط سند ذکر نشده است.',
    groups: [
      {
        title: 'پاراکلینیک بستری',
        titleEn: 'Admission Paraclinical',
        tests: [
          { name: 'CRP', value: '4', unit: '—', ref: '—', flag: 'normal' },
          { name: 'Na', value: '137', unit: 'mEq/L', ref: '135–145', flag: 'normal' },
          { name: 'K', value: '3.7', unit: 'mEq/L', ref: '3.5–5.1', flag: 'normal' },
          { name: 'R:CR', value: '0.8', unit: '—', ref: '—', flag: 'normal' },
          { name: 'Sputum culture', value: 'URF +1', unit: '—', ref: '—', flag: 'borderline' },
          { name: 'Urine culture (خلاصه)', value: 'E. coli', unit: '—', ref: 'No growth', flag: 'positive' },
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Imaging                                                           */
/* ------------------------------------------------------------------ */

export interface ImagingStudy {
  id: string;
  title: string;
  center: string;
  date: string;
  gregorian: string;
  modality: string;
  orderedBy: string;
  findings: string[];
  impression: string;
  sourceIds: number[];
  images?: number[];
  tag: 'ریه' | 'سینوس' | 'استخوان' | 'شکم' | 'چشم' | 'پستان';
}

export const imaging: ImagingStudy[] = [
  {
    id: 'tooska-sinus',
    title: 'سی‌تی اسکن سینوس‌های پارانازال (کرونال)',
    center: 'مرکز تصویربرداری توسکا',
    date: '۱۴۰۵/۰۴/۱۸',
    gregorian: '۹ ژوئیه ۲۰۲۶',
    modality: 'Spiral CT — Coronal',
    orderedBy: 'دکتر امیرافزاز فلاح',
    tag: 'سینوس',
    findings: [
      'انحراف سپتوم بینی به سمت راست و چپ.',
      'تغییرات پس از جراحی توربینکتومی میانی دوطرفه.',
      'اوپاسیفیکاسیون تقریباً کامل سینوس فرونتال چپ و اوپاسیفیکاسیون نسبی اتموئید و ماگزیلاری دوطرفه.',
      'ضخیم‌شدن مخاط سینوس فرونتال راست و ترشحات هایپردنس.',
      'انسداد هر دو OMC (Ostiomeatal Complex).',
    ],
    impression: 'سینوزیت مزمن همراه با تغییرات التهابی جدید، به‌ویژه در سینوس ماگزیلاری چپ.',
    sourceIds: [14, 33],
    images: [14, 33],
  },
  {
    id: 'tooska-thorax',
    title: 'HRCT توراکس',
    center: 'مرکز تصویربرداری توسکا',
    date: '۱۴۰۵/۰۴/۱۸',
    gregorian: '۹ ژوئیه ۲۰۲۶',
    modality: 'Spiral Multi-slice HRCT + MPR',
    orderedBy: 'دکتر امیرافزاز فلاح',
    tag: 'ریه',
    findings: [
      'ضایعه مشخص ۱۵×۱۰ میلی‌متر در بخش داخلی پستان چپ.',
      'آتلکتازی نواری در قاعده ریه چپ.',
      'ضخیم‌شدن خفیف دیواره برونش‌ها در هر دو ریه به‌نفع برونشیت خفیف.',
      'بدون توده فوکال ریوی، کانسولیداسیون یا انفیلتراسیون.',
      'بدون لنفادنوپاتی یا توده قابل توجه در مدیاستن؛ بدون ضخیم‌شدن پلور و بدون تجمع مایع.',
      'قفسه سینه استخوانی طبیعی.',
    ],
    impression: 'برونشیت خفیف؛ آتلکتازی قاعده ریه چپ؛ ضایعه پستان چپ نیازمند ارزیابی تکمیلی.',
    sourceIds: [14, 34],
    images: [14, 34],
  },
  {
    id: 'tooska-laryngo',
    title: 'CT لارنگو برونکوگرافی مجازی + ۳D',
    center: 'مرکز تصویربرداری توسکا',
    date: '۱۴۰۵/۰۴/۱۸',
    gregorian: '۹ ژوئیه ۲۰۲۶',
    modality: 'Multi-slice Spiral + MinIP + MPR + Volume Rendering',
    orderedBy: 'دکتر امیرافزاز فلاح',
    tag: 'ریه',
    findings: [
      'بدون شواهد تنگی یا استنوز در لارنکس، تراشه یا برونش‌های اصلی.',
      'بزرگی لوزه زبانی دوطرفه: راست ۲۰×۱۸ و چپ ۲۱×۱۷ میلی‌متر.',
      'تنگی راه هوایی در سطح اوروفارنکس.',
      'اوروفارنکس و قاعده زبان طبیعی؛ سینوس پیریفورم، چین آری‌اپیگلوت، سوپراگلوت، گلوت، ساب‌گلوت و ونتریکول‌های لارنکس طبیعی.',
      'غضروف‌های لارنکس، تراشه و کارینا طبیعی.',
    ],
    impression: 'بزرگی لوزه‌های زبانی با کاهش کالیبر راه هوایی در سطح اوروفارنکس؛ بدون تنگی لارنگوتراشه‌ای.',
    sourceIds: [15, 35],
    images: [15, 35],
  },
  {
    id: 'ct-chest',
    title: 'سی‌تی اسکن اسپیرال ریه',
    center: 'مرکز آموزشی و درمانی فیروزگر',
    date: '۱۴۰۵/۰۳/۲۸',
    gregorian: '۱۸ ژوئن ۲۰۲۶',
    modality: 'Spiral CT',
    orderedBy: 'دکتر پیمان فامیلی',
    tag: 'ریه',
    findings: [
      'ضخیم‌شدن دیواره برونش‌ها (bronchial wall thickening) در هر دو ریه.',
      'الگوی مطرح‌کننده درجه‌ای از بیماری انسدادی راه هوایی.',
      'بدون کدورت غیرطبیعی، بدون اتساع غیرطبیعی عروق ریوی.',
      'بدون مایع در فضای جنبی؛ بدون آدنوپاتی یا توده مدیاستن.',
      'قفسه سینه استخوانی طبیعی.',
    ],
    impression: 'تغییرات التهابی برونشال سازگار با بیماری راه هوایی؛ بدون یافته حاد ریوی.',
    sourceIds: [2],
  },
  {
    id: 'dxa',
    title: 'سنجش تراکم استخوان — ستون فقرات و هیپ',
    center: 'بیمارستان طالقانی — بخش پزشکی هسته‌ای',
    date: '۱۴۰۵/۰۵/۱۱',
    gregorian: '۲ اوت ۲۰۲۶',
    modality: 'DXA — Holologic Explorer',
    orderedBy: 'ارجاع پزشک',
    tag: 'استخوان',
    findings: [
      'ستون فقرات کمری L1–L4: BMD کل ۱٫۰۵۵ گرم بر سانتی‌متر مربع — T-score 0.1، Z-score 0.1.',
      'گردن فمور: ۰٫۸۵۵ — T-score 0.1، Z-score 0.2.',
      'هیپ چپ (Total): ۰٫۸۸۲ — T-score −۰٫۵، Z-score −۰٫۴.',
      'WHO Classification: Normal — Fracture Risk: Not increased.',
    ],
    impression: 'تراکم استخوان در محدوده طبیعی؛ ریسک شکستگی افزایش نیافته است.',
    sourceIds: [13, 19, 20],
    images: [13, 19, 20],
  },
  {
    id: 'sonography',
    title: 'سونوگرافی شکم و لگن',
    center: 'مرکز تصویربرداری',
    date: '۱۴۰۵/۰۷/۲۷',
    gregorian: '۱۹ اکتبر ۲۰۲۶',
    modality: 'Ultrasonography',
    orderedBy: 'پزشک معالج',
    tag: 'شکم',
    findings: [
      'کبد با اندازه و اکوی طبیعی؛ بدون ضایعه فوکال.',
      'کیسه صفرا طبیعی و بدون سنگ؛ مجاری صفراوی بدون اتساع.',
      'کلیه‌ها با اندازه و شکل طبیعی؛ بدون سنگ یا هیدرونفروز.',
      'طحال و لوزالمعده طبیعی؛ مثانه با دیواره طبیعی.',
      'رحم و تخمدان‌ها طبیعی؛ بدون مایع آزاد در لگن.',
      'ساک حاملگی رویت نشد.',
    ],
    impression: 'سونوگرافی شکم و لگن نرمال؛ رویت‌نشدن ساک حاملگی هم‌راستا با سابقه سقط اخیر.',
    sourceIds: [21],
    images: [21],
  },
  {
    id: 'oct',
    title: 'OCT ماکولا — چشم راست',
    center: 'Optovue — تصویربرداری شبکیه',
    date: '۱۴۰۴/۰۶/۲۹',
    gregorian: '۲۰ سپتامبر ۲۰۲۵',
    modality: 'Optical Coherence Tomography',
    orderedBy: 'دکتر حسین آقایی',
    tag: 'چشم',
    findings: [
      'تصویربرداری OCT ماکولا چشم راست انجام شد.',
      'اسکن خطی با نرم‌افزار Optovue / Software Version 2018.1.1.63.',
      'تصاویر برای بررسی همزمان با معاینه بالینی چشم و پیگیری توده ملتحمه ثبت شده‌اند.',
    ],
    impression: 'تصویر OCT ثبت‌شده؛ تفسیر نهایی نیازمند بازخوانی توسط چشم‌پزشک است.',
    sourceIds: [11, 12, 16, 32],
    images: [11, 12, 16, 32],
  },
  {
    id: 'breast',
    title: 'یافته اتفاقی پستان چپ در HRCT',
    center: 'مرکز تصویربرداری توسکا',
    date: '۱۴۰۵/۰۴/۱۸',
    gregorian: '۹ ژوئیه ۲۰۲۶',
    modality: 'HRCT Thorax',
    orderedBy: 'دکتر امیرافزاز فلاح',
    tag: 'پستان',
    findings: [
      'ضایعه well-defined با ابعاد ۱۵×۱۰ میلی‌متر در بخش داخلی پستان چپ.',
      'بدون لنفادنوپاتی زیربغل یا مدیاستن در تصویر.',
    ],
    impression: 'نیازمند سونوگرافی اختصاصی پستان و ارزیابی تخصصی برای تعیین ماهیت ضایعه.',
    sourceIds: [14],
    images: [14],
  },
];

/* ------------------------------------------------------------------ */
/*  Medications                                                       */
/* ------------------------------------------------------------------ */

export interface Medication {
  name: string;
  dose: string;
  route: string;
  frequency: string;
  status: 'جاری' | 'دوره بستری' | 'مكمل' | 'نیازمند تأیید';
  purpose: string;
  sourceIds: number[];
  note?: string;
}

export const medications: Medication[] = [
  {
    name: 'درمان استنشاقی کنترل‌کننده آسم (کورتیکواستروئید استنشاقی)',
    dose: 'طبق نسخه',
    route: 'استنشاقی',
    frequency: 'دوز نگهدارنده — هر ۱۲ ساعت',
    status: 'نیازمند تأیید',
    purpose: 'کنترل التهاب راه هوایی و پیشگیری از حملات آسم',
    sourceIds: [22, 23, 25],
    note: 'نام و دوز دقیق در نسخه دست‌نویس نیازمند بازخوانی و تأیید داروساز است.',
  },
  {
    name: 'سالبوتامول (اسپری تسکینی)',
    dose: 'طبق نسخه',
    route: 'استنشاقی',
    frequency: 'در صورت نیاز (PRN)',
    status: 'نیازمند تأیید',
    purpose: 'تسکین سریع تنگی نفس و برونکواسپاسم',
    sourceIds: [22, 23, 25],
    note: 'ثبت بر اساس سابقه درمان دارویی آسم؛ جزئیات نسخه نیازمند تأیید.',
  },
  {
    name: 'آنتی‌بیوتیک هدفمند بر اساس آنتی‌بیوگرام',
    dose: 'طبق دستور',
    route: 'تزریقی',
    frequency: 'طی بستری آبان ۱۴۰۵',
    status: 'دوره بستری',
    purpose: 'درمان عفونت ادراری کلبسیلا پنومونیه',
    sourceIds: [22, 28, 29],
    note: 'کلبسیلا به آمیکاسین و جنتامایسین حساس و به چند داروی دیگر مقاوم بود.',
  },
  {
    name: 'مکمل ویتامین D',
    dose: 'طبق دستور پزشک',
    route: 'خوراکی',
    frequency: 'هفتگی / ماهانه',
    status: 'مكمل',
    purpose: 'اصلاح سطح ویتامین D (۳۰ ng/mL)',
    sourceIds: [10, 13],
    note: 'دوز دقیق مکمل در اسناد موجود ثبت نشده است.',
  },
  {
    name: 'مکمل کلسیم',
    dose: 'طبق دستور پزشک',
    route: 'خوراکی',
    frequency: 'روزانه',
    status: 'مكمل',
    purpose: 'هیپوکلسمی خفیف (Ca 8.1 mg/dL)',
    sourceIds: [7, 13],
    note: 'با توجه به تراکم استخوان نرمال، دوز نیازمند تعیین پزشک است.',
  },
];

export const medicationNotes = [
  'فهرست دارویی از نسخه‌ها و فرم‌های ترخیص موجود بازسازی شده است؛ چند مورد دست‌نویس ناخوانا بوده و با برچسب «نیازمند تأیید» مشخص شده‌اند.',
  'پیش از ادامه درمان، تداخل‌ها و دوزها باید توسط پزشک معالج یا داروساز بازبینی شوند.',
];

/* ------------------------------------------------------------------ */
/*  Clinical summary / follow-ups                                     */
/* ------------------------------------------------------------------ */

export const clinicalSummary = `بیمار خانم ۳۲ ساله، غیرسیگاری، با سابقه بیماری راه هوایی/آسم و بستری اخیر در بیمارستان مسیح دانشوری (۱۴۰۵/۰۸/۰۱ تا ۱۴۰۵/۰۸/۱۰) به دلیل حمله آسم در زمینه علائم شبه‌آنفلوانزا و سابقه سقط اخیر. در تصویربرداری، سینوزیت مزمن با تشدید التهابی، ضخیم‌شدن دیواره برونش و بزرگی لوزه‌های زبانی با تنگی اوروفارنکس دیده شده است. اسپیرومتری الگوی طبیعی دارد و تست متاکولین با افت ۱۹٫۶٪ FEV1 در آستانه مثبت‌شدن است. توده ملتحمه چشم راست تحت اکسیزیون قرار گرفته و پاتولوژی شوانوم خوش‌خیم را نشان داده است. عفونت ادراری کلبسیلا در بستری اخیر شناسایی و بر اساس آنتی‌بیوگرام درمان شده است. کمبود مرزی ویتامین D، هیپوکلسمی خفیف و اندیس‌های میکروسیتیک نیازمند پیگیری هستند. ضایعه اتفاقی ۱۵×۱۰ میلی‌متر پستان چپ از مهم‌ترین موارد نیازمند ارزیابی تکمیلی است.`;

export interface FollowUp {
  title: string;
  detail: string;
  priority: 'فوری' | 'کوتاه‌مدت' | 'دوره‌ای';
  specialty: string;
}

export const followUps: FollowUp[] = [
  {
    title: 'ارزیابی توده پستان چپ',
    detail: 'سونوگرافی اختصاصی پستان و در صورت لزوم مشاوره جراحی/بیوپسی برای ضایعه ۱۵×۱۰ میلی‌متر کشف‌شده در HRCT.',
    priority: 'فوری',
    specialty: 'جراحی / تصویربرداری پستان',
  },
  {
    title: 'پیگیری سقط و سلامت باروری',
    detail: 'ویزیت درمانگاه زنان، بررسی ساک حاملگی و علائم حیاتی، ارزیابی آزمایشگاهی و مشاوره پیش از بارداری بعدی.',
    priority: 'کوتاه‌مدت',
    specialty: 'زنان و زایمان',
  },
  {
    title: 'کنترل و درمان آسم',
    detail: 'پیگیری درمانگاه ریه، آموزش تکنیک اسپری، بررسی پایبندی درمان، اکشن‌پلن آسم و کنترل محرک‌ها/سینوزیت.',
    priority: 'کوتاه‌مدت',
    specialty: 'ریه و آلرژی',
  },
  {
    title: 'پیگیری عفونت ادراری',
    detail: 'کنترل علائم ادراری و در صورت لزوم کشت ادرار کنترل پس از درمان بر اساس آنتی‌بیوگرام.',
    priority: 'کوتاه‌مدت',
    specialty: 'عفونی / کلیه و مجاری ادراری',
  },
  {
    title: 'ارزیابی توده ملتحمه',
    detail: 'معاینه مجدد چشم‌پزشکی و پیگیری بهبودی محل اکسیزیون؛ شوانوم خوش‌خیم است ولی معاینه دوره‌ای توصیه می‌شود.',
    priority: 'دوره‌ای',
    specialty: 'چشم‌پزشکی',
  },
  {
    title: 'بررسی میکروسیتوز و ویتامین D',
    detail: 'اندازه‌گیری فریتین، آهن، TIBC، الکتروفورز هموگلوبین و اصلاح کمبود ویتامین D/کلسیم.',
    priority: 'کوتاه‌مدت',
    specialty: 'خون / تغذیه',
  },
  {
    title: 'پیگیری سینوزیت مزمن',
    detail: 'ارزیابی مجدد توسط گوش‌وگلو‌وبینی و تصمیم‌گیری در مورد درمان دارویی یا جراحی سینوس به‌ویژه سمت چپ.',
    priority: 'دوره‌ای',
    specialty: 'گوش و گلو و بینی',
  },
  {
    title: 'ارزیابی بزرگی لوزه زبانی',
    detail: 'بررسی علائم انسدادی خواب/دشواری تنفسی و ارتباط آن با آسم و تنگی اوروفارنکس.',
    priority: 'دوره‌ای',
    specialty: 'گوش و گلو و بینی',
  },
];

export const dataQualityNotes = [
  'بیشتر تاریخ‌ها از نسخه‌های شمسی اسناد استخراج و به میلادی معادل‌سازی شده‌اند؛ مرجع نمایش، تاریخ شمسی است.',
  'تاریخ تولد ۱۳۷۳/۰۲/۲۴ (معادل ۱۴ مه ۱۹۹۴) طبق برگه معاینه چشم بیمارستان مدرس و خلاصه بستری مسیح دانشوری تأیید شده است؛ برگه اسپیرومتری مسیح دانشوری نیز ۱۱/۵/۱۹۹۴ و سن ۳۲ سال را ثبت کرده است.',
  'قد و وزن در اسناد مختلف متفاوت ثبت شده است: ۱۶۲ سانتی‌متر (جدول اسپیرومتری)، ۱۶۳ (DXA) و ۱۶۸ سانتی‌متر با وزن ۸۲ کیلوگرم (برگه گرافیکی اسپیرومتری مسیح دانشوری)؛ وزن‌های ۷۹ و ۸۰ کیلوگرم نیز در اسناد دیده می‌شود.',
  'دوز داروهای نسخه‌های دست‌نویس ۱۴۰۵/۰۴/۳۱ خوانای کامل ندارد و باید توسط پزشک/داروساز تأیید شود.',
  'گزارش متاکولین با افت ۱۹٫۶٪ دقیقاً زیر آستانه ۲۰٪ است؛ تفسیر نهایی نیازمند قضاوت پزشک معالج است.',
  'در خلاصه بستری کشت ادرار E. coli و در برگه آزمایش اختصاصی کلبسیلا پنومونیه گزارش شده است؛ اختلاف بین دو سند وجود دارد و باید با آزمایشگاه/پزشک کنترل شود.',
  'تاریخ پذیرش پنل آزمایشگاهی قلهک ۱۴۰۵/۰۳/۱۱ ثبت شده، در حالی که نمونه HLA در ۱۴۰۵/۰۳/۲۳ دریافت و در ۱۴۰۵/۰۳/۲۷ گزارش شده است؛ تاریخ‌ها از خود اسناد نقل شده‌اند.',
];

export const stats = {
  documents: documents.length,
  uniqueEvents: timeline.length,
  admissions: 1,
  pathologies: 1,
  imaging: imaging.length,
  labPanels: labPanels.length,
  activeProblems: problems.filter((p) => p.status === 'فعال' || p.status === 'تحت پیگیری').length,
  followUps: followUps.length,
};

export const categoryOrder: Category[] = [
  'آزمایش',
  'تصویربرداری',
  'ویزیت',
  'بستری',
  'اقدام',
  'پاتولوژی',
  'دارو',
  'سایر',
];

export const categoryMeta: Record<Category, { tone: 'teal' | 'sky' | 'amber' | 'rose' | 'violet' | 'slate' | 'emerald' | 'indigo' }> = {
  آزمایش: { tone: 'teal' },
  تصویربرداری: { tone: 'sky' },
  ویزیت: { tone: 'indigo' },
  بستری: { tone: 'amber' },
  اقدام: { tone: 'violet' },
  پاتولوژی: { tone: 'rose' },
  دارو: { tone: 'emerald' },
  سایر: { tone: 'slate' },
};
