import { MONTHS } from './utils/period';

export type Lang = 'en' | 'fa';

/** Every language of the site. The switcher lists them in this order. */
export const LANGS: { code: Lang; name: string; short: string; }[] = [
  { code: 'en', name: 'English', short: 'EN' },
  { code: 'fa', name: 'فارسی', short: 'فا' },
];

export interface LangProps {
  lang: Lang;
}

export const homePath = (lang: Lang) => (lang === 'fa' ? '/fa' : '/');

/** The address of an English path, such as "/tools/jalali-date", in the given language. */
export const localPath = (lang: Lang, path: string) => {
  if (lang === 'en' || !path.startsWith('/')) return path;
  return path === '/' ? homePath(lang) : `${homePath(lang)}${path}`;
};

/** For page metadata: tells search engines where each language of a page lives. */
export const alternates = (lang: Lang, path: string) => ({
  canonical: localPath(lang, path),
  languages: { en: path, fa: localPath('fa', path), 'x-default': path },
});

/** Content items keep their Persian text in `fa`. Anything not translated stays in English. */
export function localize<T extends { fa?: object }>(item: T, lang: Lang): T {
  return lang === 'fa' ? { ...item, ...item.fa } : item;
}

export const digits = (value: number | string, lang: Lang) =>
  lang === 'fa' ? String(value).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]) : String(value);

const PERSIAN_MONTHS = [
  'ژانویه',
  'فوریه',
  'مارس',
  'آوریل',
  'مه',
  'ژوئن',
  'ژوئیه',
  'اوت',
  'سپتامبر',
  'اکتبر',
  'نوامبر',
  'دسامبر',
];

/** Shows an experience date such as "Feb 2023 - Present". */
export function formatPeriod(date: string, lang: Lang): string {
  if (lang === 'en') return date;

  return date
    .split(' - ')
    .map((part) => {
      const [month, year] = part.trim().split(/\s+/);
      if (!year) return 'اکنون';
      return `${PERSIAN_MONTHS[MONTHS.indexOf(month.slice(0, 3).toLowerCase())]} ${digits(year, lang)}`;
    })
    .join(' تا ');
}

export function formatDuration(months: number, lang: Lang): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;

  return lang === 'fa'
    ? [years && `${digits(years, lang)} سال`, rest && `${digits(rest, lang)} ماه`].filter(Boolean).join(' و ')
    : [years && `${years} yr`, rest && `${rest} mo`].filter(Boolean).join(' ');
}

const en = {
  name: 'M.K. Qoliyan',
  meta: {
    title: 'M.K. Qoliyan | Full-stack developer and AI specialist',
    description:
      'M.K. Qoliyan builds web products and AI tools, teaches developers, and shares free tools. Request a free call.',
  },
  nav: {
    label: 'Main',
    services: 'Services',
    work: 'Work',
    experience: 'Experience',
    free: 'Free library',
    answers: 'Answers',
    call: 'Request a call',
    open: 'Open menu',
    close: 'Close menu',
    language: 'Language',
  },
  hero: {
    group: 'What I do',
    portrait: 'M.K. Qoliyan in a blue suit and round black glasses, arms crossed, in an office',
    views: [
      {
        label: 'I build',
        title: 'I build web products and AI tools',
        text: 'Full-stack developer in Tehran, working remotely with teams in Iran, Dubai and Canada.',
        link: 'See the work',
        href: '#work',
      },
      {
        label: 'I teach',
        title: 'I teach people to build with AI',
        text: 'Web development and practical AI, for one person or a whole team, on a project you care about.',
        link: 'Ask about lessons',
        href: '#call',
      },
      {
        label: 'I share',
        title: 'I give a lot of it away',
        text: 'Free tools you can use right now, plus a free first call for anyone who is stuck.',
        link: 'Open the free library',
        href: '#free',
      },
    ],
  },
  stats: {
    label: 'Results',
    items: [
      { value: '20 years', label: 'building for the web, since 2006' },
      { value: '50+ sites', label: 'delivered as a freelancer' },
      { value: '50K+', label: 'downloads of the Footab Android app' },
      { value: '1,000+', label: 'active users on the NovinCloud console' },
    ],
  },
  services: {
    title: 'What you can hire me for',
    doneFor: 'Done for',
    ask: 'Ask about it',
  },
  projects: {
    title: 'Look closer at the work',
    filter: 'Filter projects',
    all: 'All',
    yourProject: ['Your project', 'goes here'],
    yours: 'Yours',
    yoursText: 'The first call is free. Bring a sketch, a brief or just a question.',
  },
  experience: {
    title: 'Where I’ve worked since 2022',
    intro:
      'Choose a job to read what I did there. Before these came freelance work from 2006 to 2018, with more than 50 websites for small businesses and startups.',
    education: 'Education',
    comma: ',',
    resume: 'Download résumé (PDF)',
    resumeWorking: 'Preparing PDF…',
    resumeError: 'The PDF could not be made. Please try again.',
  },
  library: {
    title: 'Free, and no sign-up',
    intro: 'Things I make and share. Use them, and pass them on.',
    group: 'Kind',
    open: 'Open',
    tabs: { tool: 'Tools', tutorial: 'Tutorials', article: 'Articles' },
    empty: { tool: 'No tools here yet.', tutorial: 'No tutorials here yet.', article: 'No articles here yet.' },
    suggest: 'Tell me what you’d like to learn',
  },
  answers: {
    title: 'Quick answers',
    intro: 'What people usually want to know before a first call.',
  },
  call: {
    title: 'Request a free call',
    intro:
      'Leave your number and I’ll call you. I take requests any day, at any hour. Tell me what you’re building or learning, and you’ll leave with a next step, whether or not we work together.',
    group: 'How to reach me',
    callMe: 'Call me',
    justMessage: 'Just a message',
    name: 'Name',
    phone: 'Phone number',
    phoneHint: 'Outside Iran? Start with your country code, such as +971.',
    contact: 'Email or Telegram username',
    about: 'What is it about? (optional)',
    message: 'Your message',
    submitCall: 'Request a call',
    submitMessage: 'Send message',
    sending: 'Sending…',
    sentCall: 'Got it. I’ll call you on that number.',
    sentMessage: 'Sent. I’ll get back to you.',
  },
  errors: {
    callFields: 'Name and phone number are required',
    messageFields: 'All fields are required',
    phone: 'Enter a phone number, such as 0912 345 6789 or +971 50 123 4567',
    contact: 'Enter an email address or a Telegram username',
    tooMany: 'Too many submissions. Please try again later.',
    failed: 'Failed to send. Please try again.',
  },
  social: { telegram: 'Telegram', instagram: 'Instagram', linkedin: 'LinkedIn' },
  textTool: {
    title: 'Persian text cleaner',
    description: 'Free tool that swaps Arabic letters for Persian ones and repairs half-spaces, punctuation and digits.',
    intro:
      'Paste text from an old file or a PDF. It swaps Arabic letters for Persian ones and repairs half-spaces and punctuation. Your text stays in your browser.',
    raw: 'Your text',
    cleaned: 'Cleaned',
    digits: 'Use Persian digits',
    copy: 'Copy cleaned text',
    copied: 'Copied',
    copyFailed: 'Select the text to copy it',
  },
  dateTool: {
    title: 'Jalali date converter',
    description: 'Free tool that converts dates between the Persian (Jalali) and Gregorian calendars.',
    intro: 'Change either date and the other one follows.',
    persian: 'Persian',
    gregorian: 'Gregorian',
    day: 'Day',
    month: 'Month',
    year: 'Year',
    date: 'Date',
    outOfRange:
      'That date isn’t in the Persian calendar. Use a year from 1200 to 1500, and a day the month has.',
  },
};

type Dictionary = typeof en;

// \u2066 and \u2069 keep phone numbers left to right inside Persian sentences.
const fa: Dictionary = {
  name: 'م.ک. قلییان',
  meta: {
    title: 'م.ک. قلییان | توسعه‌دهنده فول‌استک و متخصص هوش مصنوعی',
    description:
      'ساخت محصولات وب و ابزارهای هوش مصنوعی، آموزش برنامه‌نویسی و ابزارهای رایگان. برای یک تماس رایگان درخواست بدهید.',
  },
  nav: {
    label: 'اصلی',
    services: 'خدمات',
    work: 'نمونه‌کارها',
    experience: 'سوابق کاری',
    free: 'کتابخانه رایگان',
    answers: 'پرسش‌ها',
    call: 'درخواست تماس',
    open: 'باز کردن منو',
    close: 'بستن منو',
    language: 'زبان',
  },
  hero: {
    group: 'کارهای من',
    portrait: 'م.ک. قلییان با کت‌وشلوار آبی و عینک گرد مشکی، دست‌به‌سینه در دفتر کار',
    views: [
      {
        label: 'می‌سازم',
        title: 'محصولات وب و ابزارهای هوش مصنوعی می‌سازم',
        text: 'توسعه‌دهنده فول‌استک در تهران، با تجربه دورکاری با تیم‌هایی در ایران، دبی و کانادا.',
        link: 'دیدن نمونه‌کارها',
        href: '#work',
      },
      {
        label: 'یاد می‌دهم',
        title: 'ساختن با هوش مصنوعی را یاد می‌دهم',
        text: 'آموزش توسعه وب و هوش مصنوعی کاربردی، برای یک نفر یا کل تیم، روی پروژه خودتان.',
        link: 'پرسیدن درباره آموزش',
        href: '#call',
      },
      {
        label: 'به اشتراک می‌گذارم',
        title: 'خیلی چیزها را رایگان می‌گذارم',
        text: 'ابزارهای رایگانی که همین حالا به کار می‌آیند، و تماس اول رایگان برای هر کسی که جایی گیر کرده است.',
        link: 'رفتن به کتابخانه رایگان',
        href: '#free',
      },
    ],
  },
  stats: {
    label: 'نتایج',
    items: [
      { value: '۲۰ سال', label: 'ساخت برای وب، از سال ۲۰۰۶' },
      { value: 'بیش از ۵۰ سایت', label: 'تحویل‌شده به‌عنوان فریلنسر' },
      { value: 'بیش از ۵۰ هزار', label: 'دانلود اپلیکیشن اندروید Footab' },
      { value: 'بیش از ۱۰۰۰', label: 'کاربر فعال در کنسول NovinCloud' },
    ],
  },
  services: {
    title: 'چه کاری می‌توانید به من بسپارید',
    doneFor: 'انجام‌شده برای',
    ask: 'درباره‌اش بپرسید',
  },
  projects: {
    title: 'نگاهی نزدیک‌تر به کارها',
    filter: 'فیلتر پروژه‌ها',
    all: 'همه',
    yourProject: ['جای پروژه شما', 'اینجاست'],
    yours: 'پروژه شما',
    yoursText: 'تماس اول رایگان است. یک طرح اولیه، شرح پروژه یا فقط یک سؤال بیاورید.',
  },
  experience: {
    title: 'از ۲۰۲۲ کجا کار کرده‌ام',
    intro:
      'هر شغل را باز کنید تا ببینید آنجا چه کرده‌ام. پیش از این‌ها، از ۲۰۰۶ تا ۲۰۱۸ فریلنسر بودم و بیش از ۵۰ وب‌سایت برای کسب‌وکارهای کوچک و استارتاپ‌ها ساختم.',
    education: 'تحصیلات',
    comma: '،',
    resume: 'دانلود رزومه انگلیسی (PDF)',
    resumeWorking: 'در حال آماده‌سازی PDF…',
    resumeError: 'فایل PDF ساخته نشد. لطفاً دوباره تلاش کنید.',
  },
  library: {
    title: 'رایگان و بدون ثبت‌نام',
    intro: 'چیزهایی که می‌سازم و به اشتراک می‌گذارم. استفاده کنید و به دیگران هم برسانید.',
    group: 'نوع',
    open: 'باز کردن',
    tabs: { tool: 'ابزارها', tutorial: 'آموزش‌ها', article: 'مقاله‌ها' },
    empty: {
      tool: 'هنوز ابزاری اینجا نیست.',
      tutorial: 'هنوز آموزشی اینجا نیست.',
      article: 'هنوز مقاله‌ای اینجا نیست.',
    },
    suggest: 'بگویید دوست دارید چه چیزی یاد بگیرید',
  },
  answers: {
    title: 'پاسخ‌های کوتاه',
    intro: 'چیزهایی که معمولاً پیش از تماس اول می‌پرسند.',
  },
  call: {
    title: 'درخواست تماس رایگان',
    intro:
      'شماره‌تان را بگذارید تا با شما تماس بگیرم. هر روز و هر ساعتی می‌توانید درخواست بدهید. بگویید چه می‌سازید یا چه یاد می‌گیرید؛ چه با هم کار کنیم چه نه، قدم بعدی‌تان را می‌دانید.',
    group: 'راه ارتباط',
    callMe: 'با من تماس بگیرید',
    justMessage: 'فقط پیام',
    name: 'نام',
    phone: 'شماره تلفن',
    phoneHint: 'خارج از ایران هستید؟ با کد کشور شروع کنید، مثل \u2066+971\u2069.',
    contact: 'ایمیل یا نام کاربری تلگرام',
    about: 'موضوع تماس (اختیاری)',
    message: 'پیام شما',
    submitCall: 'درخواست تماس',
    submitMessage: 'ارسال پیام',
    sending: 'در حال ارسال…',
    sentCall: 'دریافت شد. با همین شماره تماس می‌گیرم.',
    sentMessage: 'ارسال شد. به شما پاسخ می‌دهم.',
  },
  errors: {
    callFields: 'نام و شماره تلفن لازم است',
    messageFields: 'همه فیلدها لازم است',
    phone: 'یک شماره تلفن وارد کنید، مثل \u20660912 345 6789\u2069 یا \u2066+971 50 123 4567\u2069',
    contact: 'یک ایمیل یا نام کاربری تلگرام وارد کنید',
    tooMany: 'تعداد درخواست‌ها زیاد است. لطفاً بعداً دوباره تلاش کنید.',
    failed: 'ارسال نشد. لطفاً دوباره تلاش کنید.',
  },
  social: { telegram: 'تلگرام', instagram: 'اینستاگرام', linkedin: 'لینکدین' },
  textTool: {
    title: 'ویرایشگر متن فارسی',
    description: 'ابزار رایگانی که حروف عربی را فارسی می‌کند و نیم‌فاصله، نشانه‌گذاری و رقم‌ها را اصلاح می‌کند.',
    intro:
      'متنی را از یک فایل قدیمی یا PDF بچسبانید. حروف عربی به فارسی تبدیل و نیم‌فاصله و نشانه‌گذاری اصلاح می‌شود. متن شما از مرورگرتان خارج نمی‌شود.',
    raw: 'متن شما',
    cleaned: 'متن اصلاح‌شده',
    digits: 'رقم‌ها فارسی شوند',
    copy: 'کپی متن اصلاح‌شده',
    copied: 'کپی شد',
    copyFailed: 'متن را انتخاب و کپی کنید',
  },
  dateTool: {
    title: 'تبدیل تاریخ شمسی و میلادی',
    description: 'ابزار رایگان تبدیل تاریخ شمسی به میلادی و میلادی به شمسی.',
    intro: 'هر کدام از تاریخ‌ها را تغییر دهید، دیگری هم تغییر می‌کند.',
    persian: 'شمسی',
    gregorian: 'میلادی',
    day: 'روز',
    month: 'ماه',
    year: 'سال',
    date: 'تاریخ',
    outOfRange: 'این تاریخ در تقویم شمسی نیست. سالی از ۱۲۰۰ تا ۱۵۰۰ و روزی وارد کنید که در آن ماه باشد.',
  },
};

export const TEXT: Record<Lang, Dictionary> = { en, fa };
