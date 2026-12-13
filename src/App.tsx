import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CalendarRange,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  ExternalLink,
  FileHeart,
  FileText,
  FlaskConical,
  FolderOpen,
  Languages,
  LayoutDashboard,
  Menu,
  Pill,
  Printer,
  RotateCcw,
  ScanLine,
  Search,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import TimelineView from './components/TimelineView';
import LabsView from './components/LabsView';
import ImagingView from './components/ImagingView';
import MedicationsView from './components/MedicationsView';
import DocumentsView from './components/DocumentsView';
import SummaryView from './components/SummaryView';
import { Badge, Modal, PatientAvatar, categoryTone } from './components/ui';
import { documents, docSrc, person, stats } from './data/record';
import { useLang } from './i18n';
import { cn } from './utils/cn';

type ViewId = 'dashboard' | 'timeline' | 'labs' | 'imaging' | 'medications' | 'documents' | 'summary';

const navSections: { label: string; items: { id: ViewId; label: string; icon: typeof LayoutDashboard; hint?: string; badge?: number }[] }[] = [
  {
    label: 'مرور پرونده',
    items: [
      { id: 'dashboard', label: 'داشبورد بالینی', icon: LayoutDashboard },
      { id: 'timeline', label: 'سیر زمانی', icon: CalendarRange, badge: stats.uniqueEvents },
      { id: 'summary', label: 'خلاصه و پیگیری', icon: FileHeart, badge: stats.followUps },
    ],
  },
  {
    label: 'داده‌های بالینی',
    items: [
      { id: 'labs', label: 'آزمایش‌ها', icon: FlaskConical, badge: stats.labPanels },
      { id: 'imaging', label: 'تصویربرداری', icon: ScanLine, badge: stats.imaging },
      { id: 'medications', label: 'دارو و درمان', icon: Pill },
    ],
  },
  {
    label: 'اسناد',
    items: [{ id: 'documents', label: 'آرشیو اسناد اصلی', icon: FolderOpen, badge: stats.documents }],
  },
];

const viewTitles: Record<ViewId, string> = {
  dashboard: 'داشبورد بالینی',
  timeline: 'سیر زمانی پرونده',
  labs: 'آزمایش‌های تشخیصی',
  imaging: 'تصویربرداری',
  medications: 'دارو و برنامه درمانی',
  documents: 'آرشیو اسناد',
  summary: 'خلاصه بالینی و برنامه پیگیری',
};

export default function App() {
  const { lang, setLang, t, n, jal, greg } = useLang();
  const [view, setView] = useState<ViewId>('dashboard');
  const [drawer, setDrawer] = useState(false);
  const [docId, setDocId] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [docQuery, setDocQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const openDoc = useCallback((id: number) => {
    setDocId(id);
    setZoom(1);
    setRotation(0);
  }, []);

  const closeDoc = useCallback(() => setDocId(null), []);

  const navigate = useCallback((next: string) => {
    setView(next as ViewId);
    setDrawer(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeDoc = documents.find((d) => d.id === docId) ?? null;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDocId(null);
        setSearchOpen(false);
        setDrawer(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (activeDoc) {
      const currentIndex = documents.findIndex((d) => d.id === activeDoc.id);
      const prev = documents[currentIndex - 1];
      const next = documents[currentIndex + 1];
      const nav = (event: KeyboardEvent) => {
        if (event.key === 'ArrowRight' && next) {
          setDocId(next.id);
          setZoom(1);
          setRotation(0);
        }
        if (event.key === 'ArrowLeft' && prev) {
          setDocId(prev.id);
          setZoom(1);
          setRotation(0);
        }
      };
      window.addEventListener('keydown', nav);
      return () => window.removeEventListener('keydown', nav);
    }
  }, [activeDoc]);

  const searchResults = useMemo(() => {
    const q = docQuery.trim();
    if (!q) return documents.slice(0, 6);
    return documents
      .filter((d) => `${d.title} ${d.short} ${d.center} ${d.date} ${d.category} ${t(d.title)} ${t(d.short)} ${t(d.center)}`.includes(q))
      .slice(0, 8);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docQuery, lang]);

  const activeNav = navSections.flatMap((s) => s.items).find((i) => i.id === view);
  const docIndex = activeDoc ? documents.findIndex((d) => d.id === activeDoc.id) : -1;
  const prevDoc = docIndex > 0 ? documents[docIndex - 1] : null;
  const nextDoc = docIndex >= 0 && docIndex < documents.length - 1 ? documents[docIndex + 1] : null;

  return (
    <div className="min-h-screen paper-bg">
      {/* ---------------- Sidebar ---------------- */}
      {drawer && (
        <button
          className="fixed inset-0 z-40 bg-[#071f1b]/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setDrawer(false)}
          aria-label={t('بستن منو')}
        />
      )}
      <aside
        className={cn(
          'sidebar-bg no-print fixed inset-y-0 end-0 z-50 flex w-[274px] flex-col border-s border-white/10 text-[#e9f0ea] transition-transform duration-300 lg:translate-x-0',
          drawer ? 'translate-x-0' : lang === 'fa' ? 'translate-x-full' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between px-4 pb-4 pt-5">
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/10 backdrop-blur">
              <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
                <path d="M16 4.5 26 8v8.4c0 5.6-4.1 9.6-10 11.1-5.9-1.5-10-5.5-10-11.1V8l10-3.5Z" stroke="#e8efe6" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M16 11v9M11.5 15.5h9" stroke="#dba972" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <p className="text-[13px] font-extrabold tracking-tight">{t('پرونده سلامت')}</p>
              <p className="mt-0.5 text-[8.5px] tracking-wide text-[#a9c7bb]">{t('مرکز پایش و مرور بالینی')}</p>
            </div>
          </div>
          <button onClick={() => setDrawer(false)} className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 lg:hidden" aria-label={t('بستن')}>
            <X size={14} />
          </button>
        </div>

        {/* patient mini */}
        <div className="mx-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <PatientAvatar className="h-10 w-10 rounded-xl" textClass="text-[12px]" />
            <div className="min-w-0">
              <p className="truncate text-[12px] font-bold text-[#f0f5ee]">{lang === 'fa' ? person.name : person.nameEn}</p>
              <p className="mt-0.5 font-latin text-[8px] tracking-[0.12em] text-[#a7c3b8]" dir="ltr">
                {lang === 'fa' ? person.nameEn : person.name}
              </p>
            </div>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1">
            <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[8.5px] text-[#d4e5dc]">{t(person.ageAtLastVisit)}</span>
            <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[8.5px] text-[#d4e5dc]">{t(person.sex)}</span>
            <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[8.5px] text-[#d4e5dc]">{t('غیرسیگاری')}</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[8.5px] text-[#abc7bc]">
            <span>
              {t('پرونده')} {jal(person.fileNumber)}
            </span>
            <span className="flex items-center gap-1 text-[#d7c4a8]">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#dba972]" />
              {t('فعال')}
            </span>
          </div>
        </div>

        <nav className="mt-3 flex-1 overflow-y-auto px-3 pb-3">
          {navSections.map((section) => (
            <div key={section.label} className="mb-3">
              <p className="px-2 pb-1.5 text-[8.5px] font-medium uppercase tracking-[0.14em] text-[#87a99c]">{t(section.label)}</p>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const isActive = view === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigate(item.id)}
                      className={cn(
                        'group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-start transition',
                        isActive ? 'bg-[#eff4ec] text-[#123f36] shadow-sm' : 'text-[#c3d6cd] hover:bg-white/[0.07] hover:text-white',
                      )}
                    >
                      <item.icon size={15} strokeWidth={isActive ? 2.2 : 1.8} className={isActive ? 'text-[#15574c]' : 'text-[#96b4a7] group-hover:text-[#d8e8df]'} />
                      <span className="flex-1 text-[11px] font-medium">{t(item.label)}</span>
                      {item.badge !== undefined && (
                        <span
                          className={cn(
                            'rounded-md px-1.5 py-0.5 text-[8.5px] font-semibold tabular',
                            isActive ? 'bg-[#dbe8de] text-[#15574c]' : 'bg-white/10 text-[#b8d2c6]',
                          )}
                        >
                          {n(item.badge)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="mx-3 mb-3 rounded-xl border border-white/10 bg-white/[0.05] p-3">
          <div className="flex items-center gap-1.5 text-[9.5px] font-semibold text-[#d6e6dd]">
            <ShieldCheck size={12} className="text-[#dba972]" />
            {t('داده‌های این پرونده')}
          </div>
          <p className="mt-1.5 text-[8.5px] leading-4 text-[#9db9ad]">
            {t('از')} {n(stats.documents)} {t('سند تصویری استخراج شده و موارد نیازمند بازبینی مشخص شده‌اند.')}
          </p>
          <button
            onClick={() => navigate('documents')}
            className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg bg-white/10 py-1.5 text-[8.5px] font-medium text-[#dbe9e1] transition hover:bg-white/15"
          >
            <FolderOpen size={10} />
            {t('مشاهده اسناد اصلی')}
          </button>
        </div>

        <div className="border-t border-white/10 px-4 py-3">
          <div className="flex items-center justify-between text-[8.5px] text-[#8fad9f]">
            <span>{t('نسخه پرونده ۱٫۰')}</span>
            <span>{t('آذر ۱۴۰۵')}</span>
          </div>
        </div>
      </aside>

      {/* ---------------- Main ---------------- */}
      <div className="lg:pe-[274px]">
        <header className="no-print sticky top-0 z-30 border-b border-[#e5e0d4]/80 bg-[#f5f2eb]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-3 sm:px-6">
            <button
              onClick={() => setDrawer(true)}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#e2ddd1] bg-white text-[#375148] lg:hidden"
              aria-label={t('باز کردن منو')}
            >
              <Menu size={16} />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[9px] text-[#9aa49f]">
                <span className="hidden sm:inline">{t('پرونده پزشکی')}</span>
                <ChevronLeft size={10} className="hidden sm:block rtl:block ltr:rotate-180" />
                <span className="text-[#7a8780]">{t(viewTitles[view])}</span>
              </div>
              <div className="mt-0.5 flex items-center gap-2">
                <h1 className="truncate text-[13px] font-bold text-[#28433a]">{t(activeNav?.label ?? viewTitles[view])}</h1>
                <Badge tone="teal" className="hidden sm:inline-flex">
                  {lang === 'fa' ? person.name : person.nameEn}
                </Badge>
              </div>
            </div>

            <div className="ms-auto flex items-center gap-1.5">
              <button
                onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}
                className="flex items-center gap-1.5 rounded-xl border border-[#124d44]/25 bg-[#eaf1ec] px-2.5 py-2 text-[10px] font-semibold text-[#124d44] transition hover:bg-[#dfeae3]"
                aria-label={t('تغییر زبان')}
              >
                <Languages size={13} />
                <span>{lang === 'fa' ? 'English' : 'فارسی'}</span>
              </button>
              <div className="relative">
                <button
                  onClick={() => setSearchOpen((v) => !v)}
                  className="flex items-center gap-1.5 rounded-xl border border-[#e2ddd1] bg-white px-2.5 py-2 text-[10px] font-medium text-[#5f7068] transition hover:border-[#bfd2c7]"
                >
                  <Search size={13} />
                  <span className="hidden sm:inline">{t('جستجوی سند')}</span>
                </button>
              </div>
              <button
                onClick={() => navigate('summary')}
                className="hidden items-center gap-1.5 rounded-xl border border-[#e2ddd1] bg-white px-2.5 py-2 text-[10px] font-medium text-[#5f7068] transition hover:border-[#bfd2c7] sm:flex"
              >
                <FileText size={13} />
                {t('خلاصه پرونده')}
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 rounded-xl bg-[#124d44] px-2.5 py-2 text-[10px] font-semibold text-white transition hover:bg-[#0c3b34] sm:px-3"
              >
                <Printer size={13} />
                <span className="hidden sm:inline">{t('چاپ')}</span>
              </button>
              <div className="ms-1 hidden items-center gap-2 rounded-xl border border-[#e2ddd1] bg-white px-2.5 py-1.5 md:flex">
                <PatientAvatar className="h-6 w-6 rounded-lg" textClass="text-[9px]" />
                <div>
                  <p className="text-[9.5px] font-semibold leading-tight text-[#3c5048]">{lang === 'fa' ? person.name : person.nameEn}</p>
                  <p className="text-[8px] leading-tight text-[#9aa49f]">
                    {t('پرونده')} {jal(person.fileNumber)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {searchOpen && (
            <div className="animate-fade border-t border-[#e5e0d4] bg-[#fbf9f4]">
              <div className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search size={14} className="absolute start-3 top-1/2 -translate-y-1/2 text-[#9aa5a0]" />
                    <input
                      autoFocus
                      value={docQuery}
                      onChange={(e) => setDocQuery(e.target.value)}
                      placeholder={t('جستجو در عنوان، مرکز، تاریخ یا دسته سند...')}
                      className="w-full rounded-xl border border-[#e2ddd1] bg-white py-2.5 pe-9 ps-9 text-[11px] text-[#364b43] placeholder:text-[#a8b1ac] focus:border-[#9cbcac] focus:outline-none"
                    />
                    {docQuery && (
                      <button onClick={() => setDocQuery('')} className="absolute end-3 top-1/2 -translate-y-1/2 text-[#a0aaa5]">
                        <X size={13} />
                      </button>
                    )}
                  </div>
                  <button onClick={() => setSearchOpen(false)} className="rounded-lg border border-[#e2ddd1] bg-white px-2.5 py-2 text-[10px] text-[#6f7c76]">
                    {t('بستن')}
                  </button>
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {searchResults.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => {
                        openDoc(doc.id);
                        setSearchOpen(false);
                      }}
                      className="flex items-center gap-2 rounded-xl border border-[#eae5d9] bg-white p-2 text-start transition hover:border-[#bfd2c7]"
                    >
                      <img src={docSrc(doc.id)} alt="" className="h-9 w-9 rounded-lg object-cover" />
                      <div className="min-w-0">
                        <p className="truncate text-[9.5px] font-medium text-[#3f544b]">{t(doc.short)}</p>
                        <p className="text-[8px] text-[#a1aaa5]">{jal(doc.date)}</p>
                      </div>
                    </button>
                  ))}
                  {searchResults.length === 0 && <p className="text-[10px] text-[#9aa49f]">{t('سندی مطابق جستجو نیست.')}</p>}
                </div>
              </div>
            </div>
          )}
        </header>

        <main className="mx-auto max-w-[1440px] px-4 py-5 print-full sm:px-6">
          {view === 'dashboard' && <Dashboard onOpenDoc={openDoc} onNavigate={navigate} />}
          {view === 'timeline' && <TimelineView onOpenDoc={openDoc} />}
          {view === 'labs' && <LabsView onOpenDoc={openDoc} />}
          {view === 'imaging' && <ImagingView onOpenDoc={openDoc} />}
          {view === 'medications' && <MedicationsView onOpenDoc={openDoc} />}
          {view === 'documents' && <DocumentsView onOpenDoc={openDoc} />}
          {view === 'summary' && <SummaryView onOpenDoc={openDoc} />}

          <footer className="no-print mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#e4dfd3] py-4 text-[9px] text-[#9ba59f] sm:flex-row">
            <p>
              {t('پرونده سلامت شخصی — ساخته‌شده از اسناد بالینی شقایق میرخانی')} · {n(documents.length)} {t('سند یکتا')}
            </p>
            <p className="flex items-center gap-1">
              <ClipboardList size={10} />
              {t('این پرونده جایگزین مشاوره پزشک نیست.')}
            </p>
          </footer>
        </main>
      </div>

      {/* ---------------- Document viewer ---------------- */}
      <Modal
        open={!!activeDoc}
        onClose={closeDoc}
        wide
        title={activeDoc ? t(activeDoc.title) : ''}
        subtitle={activeDoc ? `${t(activeDoc.category)} · ${jal(activeDoc.date)} (${greg(activeDoc.gregorian)}) · ${t(activeDoc.center)}` : ''}
      >
        {activeDoc && (
          <div className="grid gap-0 md:grid-cols-[1fr_270px]">
            <div className="relative flex min-h-[300px] items-center justify-center overflow-auto bg-[#e8e4da] p-4 sm:min-h-[520px]">
              <img
                src={docSrc(activeDoc.id)}
                alt={t(activeDoc.title)}
                className="max-h-[70vh] max-w-full rounded-lg bg-white object-contain shadow-xl transition-transform duration-200"
                style={{ transform: `rotate(${rotation}deg) scale(${zoom})` }}
              />
              <div className="absolute bottom-3 start-3 flex items-center gap-1 rounded-xl border border-white/50 bg-white/90 p-1 shadow-lg backdrop-blur">
                <button
                  onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.2).toFixed(1)))}
                  className="grid h-7 w-7 place-items-center rounded-lg text-[#4f635a] transition hover:bg-[#f0ece2]"
                  aria-label={t('کوچک‌نمایی')}
                >
                  <ZoomOut size={13} />
                </button>
                <span className="w-9 text-center font-latin text-[9.5px] font-semibold text-[#4f635a] tabular">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={() => setZoom((z) => Math.min(2.6, +(z + 0.2).toFixed(1)))}
                  className="grid h-7 w-7 place-items-center rounded-lg text-[#4f635a] transition hover:bg-[#f0ece2]"
                  aria-label={t('بزرگ‌نمایی')}
                >
                  <ZoomIn size={13} />
                </button>
                <span className="mx-0.5 h-4 w-px bg-[#ddd7c9]" />
                <button
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="grid h-7 w-7 place-items-center rounded-lg text-[#4f635a] transition hover:bg-[#f0ece2]"
                  aria-label={t('چرخش')}
                >
                  <RotateCcw size={13} />
                </button>
                <button
                  onClick={() => {
                    setZoom(1);
                    setRotation(0);
                  }}
                  className="rounded-lg px-1.5 py-1 text-[8.5px] text-[#6f7c76] transition hover:bg-[#f0ece2]"
                >
                  {t('بازنشانی')}
                </button>
              </div>
            </div>

            <aside className="flex flex-col border-t border-[#e5e0d4] bg-[#fbf9f4] p-4 md:border-s md:border-t-0">
              <div className="flex items-center gap-1.5">
                <Badge tone={categoryTone(activeDoc.category)}>{t(activeDoc.category)}</Badge>
                <span className="font-latin text-[8.5px] text-[#a1aaa5]">DOC #{String(activeDoc.id).padStart(2, '0')}</span>
              </div>
              <h4 className="mt-2 text-[12px] font-bold leading-6 text-[#2e443b]">{t(activeDoc.title)}</h4>
              <div className="mt-3 space-y-2 text-[9.5px]">
                <div className="flex items-center justify-between border-b border-dashed border-[#e5e0d4] pb-1.5">
                  <span className="text-[#97a29c]">{t('تاریخ سند')}</span>
                  <span className="font-semibold text-[#485c53]">{jal(activeDoc.date)}</span>
                </div>
                <div className="flex items-center justify-between border-b border-dashed border-[#e5e0d4] pb-1.5">
                  <span className="text-[#97a29c]">{t('تاریخ میلادی')}</span>
                  <span className="font-semibold text-[#485c53]">{greg(activeDoc.gregorian)}</span>
                </div>
                <div className="flex items-start justify-between gap-3 border-b border-dashed border-[#e5e0d4] pb-1.5">
                  <span className="shrink-0 text-[#97a29c]">{t('مرکز / منبع')}</span>
                  <span className="text-end font-semibold text-[#485c53]">{t(activeDoc.center)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#97a29c]">{t('بیمار')}</span>
                  <span className="font-semibold text-[#485c53]">{lang === 'fa' ? person.name : person.nameEn}</span>
                </div>
              </div>

              {activeDoc.note && (
                <div className="mt-3 rounded-lg border border-[#efddcb] bg-[#fdf8f2] px-2.5 py-2 text-[9px] leading-5 text-[#9b714c]">
                  {t(activeDoc.note)}
                </div>
              )}

              <div className="mt-3 flex gap-1.5">
                <a
                  href={docSrc(activeDoc.id)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#124d44] py-2 text-[9.5px] font-semibold text-white transition hover:bg-[#0c3b34]"
                >
                  <ExternalLink size={11} />
                  {t('مشاهده فایل کامل')}
                </a>
                <a
                  href={docSrc(activeDoc.id)}
                  download={`document-${activeDoc.id}.jpg`}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-[#e2ddd1] bg-white text-[#5f7068] transition hover:bg-[#f4f0e6]"
                  aria-label={t('دانلود')}
                >
                  <Download size={12} />
                </a>
              </div>

              <div className="mt-4 flex items-center justify-between gap-1.5 border-t border-[#e5e0d4] pt-3">
                <button
                  disabled={!nextDoc}
                  onClick={() => {
                    if (nextDoc) {
                      setDocId(nextDoc.id);
                      setZoom(1);
                      setRotation(0);
                    }
                  }}
                  className="flex items-center gap-1 rounded-lg border border-[#e2ddd1] bg-white px-2 py-1.5 text-[9px] text-[#5f7068] transition hover:bg-[#f4f0e6] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight size={11} className="rtl:block ltr:rotate-180" />
                  {t('سند قبلی')}
                </button>
                <span className="font-latin text-[8.5px] text-[#a1aaa5]">
                  {docIndex + 1} / {documents.length}
                </span>
                <button
                  disabled={!prevDoc}
                  onClick={() => {
                    if (prevDoc) {
                      setDocId(prevDoc.id);
                      setZoom(1);
                      setRotation(0);
                    }
                  }}
                  className="flex items-center gap-1 rounded-lg border border-[#e2ddd1] bg-white px-2 py-1.5 text-[9px] text-[#5f7068] transition hover:bg-[#f4f0e6] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {t('سند بعدی')}
                  <ChevronLeft size={11} className="rtl:block ltr:rotate-180" />
                </button>
              </div>

              <div className="mt-3">
                <p className="mb-1.5 text-[8.5px] font-medium text-[#97a29c]">{t('اسناد مرتبط / همه اسناد')}</p>
                <div className="grid max-h-[168px] grid-cols-4 gap-1 overflow-y-auto pe-0.5">
                  {documents.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => {
                        setDocId(doc.id);
                        setZoom(1);
                        setRotation(0);
                      }}
                      className={cn(
                        'overflow-hidden rounded-md border-2 transition',
                        doc.id === activeDoc.id ? 'border-[#15574c]' : 'border-transparent opacity-75 hover:opacity-100',
                      )}
                      title={t(doc.short)}
                    >
                      <img src={docSrc(doc.id)} alt="" className="aspect-square w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </Modal>
    </div>
  );
}
