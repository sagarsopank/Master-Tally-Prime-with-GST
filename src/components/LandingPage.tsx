import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Check,
  ExternalLink,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Phone,
  Presentation,
  UserCheck,
} from 'lucide-react';
import accountingIllustration from '../assets/images/accounting_ledger_illustration.png';
import { COURSE_METADATA } from '../data/topicsData';

interface LandingPageProps {
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
  onStartLearning: () => void;
}

interface OfferedCourse {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  fallbackUrl: string;
  hasPortalNotes?: boolean;
}

const INSTITUTE_INFO = {
  name: 'Disha Computers',
  authorizations: 'MKCL · AICIT · MCED Authorised Center',
  centerCode: '42210066',
  address: 'Kale Layout, Ranapratap Gate, Yavatmal 445001',
  email: '42210066@mkcl.org',
  team: [
    {
      role: 'Center Head',
      name: 'Anand Chincholkar',
      phone: '9860013017',
    },
    {
      role: 'Center Coordinator',
      name: 'Vaishnavee Chincholkar',
      phone: '9503512711',
    },
    {
      role: 'Learning Facilitator (LF)',
      name: 'Sagar Komelwar',
      phone: '8007292627',
    },
  ],
};

const OFFERED_COURSES: OfferedCourse[] = [
  {
    id: 'ms-cit',
    code: 'MKCL Flagship',
    title: 'MS-CIT',
    subtitle: 'IT Literacy with AI Skills',
    description:
      'Maharashtra State Certificate in Information Technology covering essential digital productivity, cyber safety, and practical AI-assisted workflows.',
    imageUrl: 'https://www.mkcl.org/images/courses/logos/ms-cit_ai.webp',
    fallbackUrl: '/assets/course-mscit-ai.webp',
  },
  {
    id: 'klic-tally-prime-gst',
    code: 'MKCL KLiC · Accounting',
    title: 'KLiC Tally Prime with GST',
    subtitle: 'Computerised Accounting & Taxation',
    description:
      'Hands-on training in accounting fundamentals, company creation, accounting groups, ledger creation, voucher entries, and GST compliance.',
    imageUrl:
      'https://www.mkcl.org/images/courses/logos/logo-Tally-Prime-with-GST-KLiC.jpg',
    fallbackUrl: '/assets/course-klic-tally-prime-gst.jpg',
    hasPortalNotes: true,
  },
  {
    id: 'klic-adv-excel',
    code: 'MKCL KLiC · Data & Office',
    title: 'KLiC Advanced Excel',
    subtitle: 'Spreadsheets & Business Analytics',
    description:
      'Master advanced formulas, lookup functions, Pivot Tables, data validation, charts, and MIS reporting for corporate office roles.',
    imageUrl:
      'https://klic.mkcl.org/user/pages/images/courses/KLiC-Advanced-Excel-2023.jpg',
    fallbackUrl: '/assets/course-klic-adv-excel.jpg',
  },
  {
    id: 'klic-28-plus',
    code: 'Career Tracks',
    title: '28+ MKCL KLiC Courses',
    subtitle: 'Job-Ready Skill Programmes',
    description:
      'Choose from over 28 certified MKCL KLiC courses spanning Accounting, Graphic Designing, Programming, Web Development, and Digital Marketing.',
    imageUrl: 'https://klic.mkcl.org/user/pages/images/logo_klic.png',
    fallbackUrl: '/assets/course-klic-logo.png',
  },
];

const SOCIAL_LINKS = [
  {
    id: 'google',
    label: 'Google Page',
    sublabel: 'Reviews, directions & center timings',
    href: 'https://share.google/IVejCX1XXGBsZmRCG',
    accentClass: 'text-[#0057FF]',
    iconBgClass: 'bg-[#E6F0FF] text-[#0057FF]',
  },
  {
    id: 'facebook',
    label: 'Facebook Page',
    sublabel: 'Batch updates & institute news',
    href: 'https://www.facebook.com/share/1FWpWE2sV3/',
    accentClass: 'text-[#1877F2]',
    iconBgClass: 'bg-[#E6F0FF] text-[#1877F2]',
  },
  {
    id: 'instagram',
    label: 'Instagram Account',
    sublabel: '@disha.computers__ · Student highlights',
    href: 'https://www.instagram.com/disha.computers__?bqrl=b2w0MWt6cnFqNXZq',
    accentClass: 'text-[#C13584]',
    iconBgClass: 'bg-rose-50 text-[#C13584]',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Group',
    sublabel: 'Join official student & admission group',
    href: 'https://chat.whatsapp.com/Li4MjYgXTcg6JbfeQcczO8?s=sh&p=a&iam=2',
    accentClass: 'text-[#086D67]',
    iconBgClass: 'bg-[#DFF4E7] text-[#086D67]',
  },
];

function CourseCard({
  course,
  onStartLearning,
}: {
  course: OfferedCourse;
  onStartLearning: () => void;
}) {
  const [imgSrc, setImgSrc] = useState<string>(course.imageUrl);
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  return (
    <article className="rounded-2xl border border-[#E5DFD5] bg-white hover:border-[#0057FF]/45 hover:shadow-[0_10px_28px_rgba(10,34,66,0.07)] transition-all flex flex-col overflow-hidden">
      {/* Crisp Framed Course Poster / Logo */}
      <div className="aspect-[16/10] w-full bg-white border-b border-slate-100 p-4 flex items-center justify-center overflow-hidden">
        {!imgFailed ? (
          <img
            src={imgSrc}
            alt={`${course.title} — ${course.subtitle}`}
            referrerPolicy="no-referrer"
            onError={() => {
              if (imgSrc !== course.fallbackUrl) {
                setImgSrc(course.fallbackUrl);
              } else {
                setImgFailed(true);
              }
            }}
            className="w-full h-full object-contain select-none"
          />
        ) : (
          <div className="w-full h-full rounded-xl bg-[#FFF8F0] flex flex-col items-center justify-center p-4 text-center">
            <Award className="w-8 h-8 text-[#0057FF] mb-2" aria-hidden="true" />
            <span className="font-serif font-bold text-sm text-[#0A2242]">
              {course.title}
            </span>
          </div>
        )}
      </div>

      {/* Course Details */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#0057FF] truncate">
            {course.code}
          </p>
          <h3 className="font-serif font-bold text-lg text-[#0A2242] mt-1 leading-snug">
            {course.title}
          </h3>
          <p className="text-xs font-medium text-slate-500 mt-0.5">
            {course.subtitle}
          </p>
          <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
            {course.description}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {course.hasPortalNotes ? (
            <button
              type="button"
              onClick={onStartLearning}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0057FF] hover:text-[#0046D6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] rounded"
            >
              <span>Open Tally Notes</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <a
              href="https://chat.whatsapp.com/Li4MjYgXTcg6JbfeQcczO8?s=sh&p=a&iam=2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0A2242] hover:text-[#0057FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] rounded"
            >
              <span>Enquire at Center</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
          <span className="text-xs text-slate-400 font-mono">MKCL</span>
        </div>
      </div>
    </article>
  );
}

function SocialLinkIcon({ id }: { id: string }) {
  if (id === 'whatsapp') {
    return <MessageCircle className="w-4.5 h-4.5" aria-hidden="true" />;
  }
  if (id === 'google') {
    return <MapPin className="w-4.5 h-4.5" aria-hidden="true" />;
  }
  if (id === 'facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-4.5 h-4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4.5 h-4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function LandingPage({
  selectedLanguage,
  onSelectLanguage,
  onStartLearning,
}: LandingPageProps) {
  const isMarathi = selectedLanguage === 'mr';

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    const container = document.getElementById('landing-scroll-root');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      id="landing-scroll-root"
      className="h-dvh w-screen overflow-y-auto viewer-scroll scroll-smooth bg-[#FAFBFD] text-[#0A2242]"
    >
      {/* Top Navy Navigation Bar */}
      <header className="sticky top-0 z-30 h-16 bg-[#0A2242] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8">
          {/* Left: Disha Computers Brand */}
          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2.5 text-left rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen
                className="w-6 h-6 text-white shrink-0"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span className="font-display font-bold text-base sm:text-[1.08rem] tracking-tight text-white">
                {COURSE_METADATA.instituteName}
              </span>
            </button>
            <span
              className="hidden md:inline-block h-6 w-px bg-white/25"
              aria-hidden="true"
            />
          </div>

          {/* Center: Single-Line Navigation Links */}
          <nav
            aria-label="Landing page sections"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90"
          >
            <button
              type="button"
              onClick={() => scrollToSection('courses')}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded px-1 py-0.5 cursor-pointer"
            >
              Courses
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('institute')}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded px-1 py-0.5 cursor-pointer"
            >
              Our Institute
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('connect')}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded px-1 py-0.5 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Right: Cobalt Primary Header CTA */}
          <button
            type="button"
            onClick={onStartLearning}
            className="inline-flex items-center gap-2 h-10 px-4 sm:px-5 rounded-lg bg-[#0057FF] hover:bg-[#0046D6] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
          >
            <span>Open course modules</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </header>

      <main>
        {/* Warm Ivory Editorial Hero Section */}
        <section className="relative bg-[#FFF8F0] overflow-hidden border-b border-[#EFE6DA]">
          {/* Organic Corner Accents matching mockup */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 w-[200px] h-[200px] sm:w-[420px] sm:h-[420px] lg:w-[460px] lg:h-[460px] rounded-full bg-[#BCE3C9]/85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 w-[180px] h-[180px] sm:w-[270px] sm:h-[270px] rounded-full bg-[#F7BA89]/85"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Metadata, Serif Title & Actions */}
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#0A2242]/85 flex flex-wrap items-center gap-2.5 mb-5">
                  <span>Yavatmal</span>
                  <span aria-hidden="true" className="text-[#0A2242]/45">
                    ·
                  </span>
                  <span className="tabular-nums">
                    Center code {INSTITUTE_INFO.centerCode}
                  </span>
                </p>

                <h1 className="font-serif font-bold text-[#0A2242] tracking-tight leading-[1.06] text-[clamp(2.5rem,5vw,4.15rem)] [text-wrap:balance] mb-5">
                  Master Tally Prime with GST
                </h1>

                <p className="text-base sm:text-[1.125rem] text-[#1E3350] leading-relaxed max-w-lg mb-8">
                  Learn accounting fundamentals, golden rules, journal entries,
                  Tally groups, ledger creation, and voucher types.
                </p>

                {/* Primary CTA (with "No login required" underneath) + Secondary Action */}
                <div className="flex flex-wrap items-start gap-6 sm:gap-8">
                  <div className="flex flex-col items-start">
                    <button
                      type="button"
                      onClick={onStartLearning}
                      className="inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] px-6 sm:px-7 rounded-xl bg-[#0057FF] hover:bg-[#0046D6] text-white text-sm sm:text-base font-semibold shadow-[0_8px_20px_rgba(0,87,255,0.22)] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F0] cursor-pointer"
                    >
                      <span>Start free course</span>
                      <ArrowRight className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
                    </button>

                    <div className="mt-3 flex items-center gap-2 text-sm font-medium text-[#0A2242]/85">
                      <span
                        className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#158A52] text-white shrink-0"
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </span>
                      <span>No login required</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('courses')}
                    className="mt-2.5 sm:mt-3 inline-flex items-center font-display font-semibold text-base text-[#0A2242] hover:text-[#0057FF] border-b-2 border-[#0057FF] pb-1 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] rounded-xs cursor-pointer"
                  >
                    Explore courses
                  </button>
                </div>
              </div>

              {/* Right Column: Illustrated Lesson 1 Preview Card + Floating MKCL/Language Strip */}
              <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
                <div className="w-full max-w-[490px]">
                  {/* Stacked Lesson Preview Stage */}
                  <div className="relative pt-1 pr-5 sm:pr-7 pb-3 pl-2.5">
                    {/* Back Right Lined Ledger Sheet Peek */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-5 right-0 bottom-5 w-28 sm:w-36 rounded-2xl bg-white border border-slate-200/90 shadow-md rotate-[3deg] overflow-hidden"
                    >
                      <div className="w-full h-full opacity-65 flex flex-col justify-evenly px-3 py-4">
                        {Array.from({ length: 14 }).map((_, i) => (
                          <div
                            key={i}
                            className="h-px w-full bg-[#93C5FD]/60"
                          />
                        ))}
                      </div>
                      <div className="absolute inset-y-0 left-7 w-px bg-[#93C5FD]/60" />
                    </div>

                    {/* Vivid Cobalt Offset Backing Frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 left-0 right-7 sm:right-9 bottom-0 rounded-2xl bg-[#0057FF]"
                    />

                    {/* Foreground Illustrated Lesson Card */}
                    <button
                      type="button"
                      onClick={onStartLearning}
                      aria-label="Open Session 01: What is Accounting? Study Notes"
                      className="group relative block w-full text-left rounded-2xl bg-[#FFF8F0] border border-[#E7DDD0] shadow-[0_14px_34px_rgba(10,34,66,0.12)] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2 cursor-pointer"
                    >
                      {/* Subtle Mint Quarter-Circle inside preview card */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#BCE3C9]/80"
                      />

                      <div className="relative px-6 pt-5 pb-4 sm:px-7 sm:pt-6 sm:pb-5">
                        {/* Session 01 Kicker + Line */}
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-display text-xs sm:text-[13px] font-bold tracking-[0.08em] uppercase text-[#0057FF] whitespace-nowrap">
                            Session 01
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px flex-1 max-w-[110px] bg-[#0057FF]/45"
                          />
                        </div>

                        {/* Serif Lesson Title */}
                        <h2 className="font-serif font-bold text-[#0A2242] text-3xl sm:text-[2.25rem] leading-[1.08] tracking-tight">
                          What is
                          <br />
                          Accounting?
                        </h2>

                        {/* Accounting Ledger, Calculator & Coins Illustration */}
                        <div className="mt-3 sm:mt-4 -mx-1 flex items-center justify-center">
                          <img
                            src={accountingIllustration}
                            alt="Illustration of an open blue accounting ledger book, mint green calculator, and stacked gold coins"
                            className="w-full max-w-[355px] h-auto object-contain select-none transition-transform duration-300 group-hover:scale-[1.015]"
                          />
                        </div>

                        {/* Preview Card Footer */}
                        <div className="mt-2 pt-3 border-t border-[#D6CCC0] flex items-center justify-between text-xs sm:text-sm font-medium text-[#0A2242]/90">
                          <span>Study Notes</span>
                          <span className="font-mono tabular-nums font-semibold">
                            01 / 15
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Floating MKCL KLiC + Language Selector Bar */}
                  <div className="mt-4 rounded-xl bg-white border border-[#E6DFD6] shadow-[0_8px_24px_rgba(10,34,66,0.08)] px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-xs sm:text-sm">
                      <span className="font-display font-bold text-[#0A2242]">
                        MKCL KLiC
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-4 w-px bg-slate-300"
                      />
                      <span className="font-mono text-slate-600 font-medium">
                        {COURSE_METADATA.courseCode}
                      </span>
                    </div>

                    <div
                      role="group"
                      aria-label="Course language preference"
                      className="inline-flex items-center rounded-lg bg-[#E9F1FA] p-1 shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectLanguage('en')}
                        className={`px-3.5 py-1 text-xs sm:text-[13px] font-semibold rounded-md transition-all cursor-pointer ${
                          !isMarathi
                            ? 'bg-white text-[#0A2242] shadow-xs'
                            : 'text-[#0A2242]/70 hover:text-[#0A2242]'
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectLanguage('mr')}
                        className={`px-3.5 py-1 text-xs sm:text-[13px] font-semibold rounded-md transition-all cursor-pointer ${
                          isMarathi
                            ? 'bg-white text-[#0A2242] shadow-xs'
                            : 'text-[#0A2242]/70 hover:text-[#0A2242]'
                        }`}
                      >
                        मराठी
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three Feature Highlights Strip matching mockup */}
        <section
          aria-label="Course highlights"
          className="bg-white border-b border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-slate-200/80">
              {/* Highlight 1: Bilingual notes */}
              <div className="flex items-start gap-4 md:pr-8">
                <span
                  className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#C2ECD3] text-[#0A2242] shrink-0"
                  aria-hidden="true"
                >
                  <MessagesSquare className="w-7 h-7" strokeWidth={1.75} />
                </span>
                <div>
                  <h2 className="font-serif font-bold text-xl text-[#0A2242] leading-snug">
                    Bilingual notes
                  </h2>
                  <p className="mt-1 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    English and Marathi-English explanations.
                  </p>
                </div>
              </div>

              {/* Highlight 2: Interactive slides */}
              <div className="flex items-start gap-4 md:px-8">
                <span
                  className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#C8E2FC] text-[#0A2242] shrink-0"
                  aria-hidden="true"
                >
                  <Presentation className="w-7 h-7" strokeWidth={1.75} />
                </span>
                <div>
                  <h2 className="font-serif font-bold text-xl text-[#0A2242] leading-snug">
                    Interactive slides
                  </h2>
                  <p className="mt-1 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    Full-screen lessons, one concept at a time.
                  </p>
                </div>
              </div>

              {/* Highlight 3: 180 MCQs & 12 cases */}
              <div className="flex items-start gap-4 md:pl-8">
                <span
                  className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#FCDDBB] text-[#0A2242] shrink-0"
                  aria-hidden="true"
                >
                  <ListChecks className="w-7 h-7" strokeWidth={1.75} />
                </span>
                <div>
                  <h2 className="font-serif font-bold text-xl text-[#0A2242] leading-snug tabular-nums">
                    225 MCQs &amp; 12 cases
                  </h2>
                  <p className="mt-1 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    Practice questions with instant feedback.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Courses Offered at Disha Computers */}
        <section
          id="courses"
          className="py-14 sm:py-20 bg-[#F4F7FC] border-b border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0057FF] mb-2">
                  Authorised MKCL Programmes · Center {INSTITUTE_INFO.centerCode}
                </p>
                <h2 className="font-serif font-bold text-3xl sm:text-[2.2rem] text-[#0A2242] tracking-tight leading-tight [text-wrap:balance]">
                  Courses Offered at {INSTITUTE_INFO.name}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                  Industry-recognised computer and career certification courses backed by structured
                  classroom instruction and hands-on lab practice.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {OFFERED_COURSES.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onStartLearning={onStartLearning}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Our Institute — Disha Computers Profile & Team Directory */}
        <section
          id="institute"
          className="py-14 sm:py-20 bg-white border-b border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0057FF] mb-2">
                Our Institute · {INSTITUTE_INFO.authorizations}
              </p>
              <h2 className="font-serif font-bold text-3xl sm:text-[2.2rem] text-[#0A2242] tracking-tight leading-tight [text-wrap:balance]">
                {INSTITUTE_INFO.name}, Yavatmal
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                An authorised MKCL, AICIT, and MCED training center delivering career-focused IT,
                accounting, and digital skill education in Yavatmal with dedicated practical lab
                guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Panel: Center Authorisation, Code, Address & Official Mail */}
              <div className="lg:col-span-5 rounded-2xl border border-[#EAE0D5] bg-[#FFF8F0] p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-start gap-3 pb-4 border-b border-[#E5D9CA]">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0A2242] text-white shrink-0">
                      <Building2 className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif font-bold text-xl text-[#0A2242]">
                        {INSTITUTE_INFO.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        {INSTITUTE_INFO.authorizations}
                      </p>
                    </div>
                  </div>

                  <dl className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Award className="w-4.5 h-4.5 text-[#0057FF] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">Authorised Center Code</dt>
                        <dd className="font-mono tabular-nums font-bold text-base text-[#0A2242] mt-0.5">
                          {INSTITUTE_INFO.centerCode}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4.5 h-4.5 text-[#0057FF] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">Center Address</dt>
                        <dd className="font-medium text-[#0A2242] mt-0.5 leading-relaxed">
                          {INSTITUTE_INFO.address}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-4.5 h-4.5 text-[#0057FF] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">Official E-Mail</dt>
                        <dd className="mt-0.5">
                          <a
                            href={`mailto:${INSTITUTE_INFO.email}`}
                            className="font-mono text-sm font-semibold text-[#0057FF] hover:underline underline-offset-2"
                          >
                            {INSTITUTE_INFO.email}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 border-t border-[#E5D9CA] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>Recognised Training Center</span>
                  <span className="font-mono font-semibold text-[#0A2242]">
                    MKCL · AICIT · MCED
                  </span>
                </div>
              </div>

              {/* Right Panel: Center Contacts & Leadership Directory */}
              <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs">
                <div className="px-6 py-4 bg-[#0A2242] text-white flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4.5 h-4.5 text-sky-300 shrink-0" aria-hidden="true" />
                    <h3 className="font-display font-semibold text-base">
                      Institute Leadership &amp; Student Support
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-sky-200">
                    Direct Center Contacts
                  </span>
                </div>

                <div className="divide-y divide-slate-200 flex-1">
                  {INSTITUTE_INFO.team.map((member) => (
                    <div
                      key={member.phone}
                      className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#0057FF]">
                          {member.role}
                        </p>
                        <p className="font-serif font-bold text-lg text-[#0A2242] mt-0.5">
                          {member.name}
                        </p>
                      </div>

                      <a
                        href={`tel:+91${member.phone}`}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-[#F4F7FC] hover:border-[#0057FF]/50 hover:bg-[#EBF2FF] text-[#0A2242] font-mono tabular-nums text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                      >
                        <Phone className="w-4 h-4 text-[#0057FF] shrink-0" aria-hidden="true" />
                        <span>+91 {member.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>

                <div className="px-6 py-3.5 bg-[#F8FAFC] border-t border-slate-200/80 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
                  <span>Visit us at Kale Layout, Ranapratap Gate, Yavatmal for admissions &amp; demo sessions.</span>
                  <a
                    href="https://share.google/IVejCX1XXGBsZmRCG"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0057FF] hover:underline underline-offset-2 whitespace-nowrap"
                  >
                    <span>View on Google</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Official Community & Social Links */}
        <section
          id="connect"
          className="py-14 sm:py-16 bg-[#F4F7FC] border-b border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8 sm:mb-10">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0057FF] mb-2">
                Stay Connected · Official Channels
              </p>
              <h2 className="font-serif font-bold text-3xl sm:text-[2.1rem] text-[#0A2242] tracking-tight [text-wrap:balance]">
                Connect with {INSTITUTE_INFO.name} Online
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
                Follow our official pages for new batch announcements, student results, admission
                guidance, and instant updates.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-slate-200 bg-white hover:border-[#0057FF]/50 hover:shadow-xs p-5 flex items-start justify-between gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-xl shrink-0 ${item.iconBgClass}`}
                    >
                      <SocialLinkIcon id={item.id} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-base text-[#0A2242] group-hover:text-[#0057FF] transition-colors">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                        {item.sublabel}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 mt-1 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ${item.accentClass}`}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Final Conversion Band */}
        <section className="bg-[#0A2242] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-sky-300 mb-2">
                {INSTITUTE_INFO.name} · Center Code {INSTITUTE_INFO.centerCode}
              </p>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl tracking-tight text-white [text-wrap:balance]">
                Ready to start learning Tally Prime with GST?
              </h2>
              <p className="text-sm sm:text-base text-sky-100/85 mt-2.5 leading-relaxed">
                Open the interactive course modules directly in your browser. Switch between English
                and Marathi-English anytime—no account or sign-up needed.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#0057FF] hover:bg-[#1967FF] text-white text-sm sm:text-base font-semibold shadow-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
              >
                <span>Start free course</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="bg-[#07182E] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-semibold text-white">
              {INSTITUTE_INFO.name}
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>{INSTITUTE_INFO.authorizations}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="font-mono text-slate-400">
              Center Code {INSTITUTE_INFO.centerCode}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => scrollToSection('courses')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Courses
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('institute')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Our Institute
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('connect')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={onStartLearning}
              className="text-sky-300 hover:text-white font-medium transition-colors cursor-pointer"
            >
              Open Course
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
