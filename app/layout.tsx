import type { Metadata, Viewport } from 'next';
import { Red_Hat_Display, Red_Hat_Text, Vazirmatn } from 'next/font/google';
import './globals.css';

const display = Red_Hat_Display({ subsets: ['latin'], variable: '--font-display' });
const text = Red_Hat_Text({ subsets: ['latin'], variable: '--font-text' });
const persian = Vazirmatn({ subsets: ['arabic'], variable: '--font-persian', preload: false });

const title = 'M.K. Qoliyan | Full-stack developer and AI specialist';
const description =
  'M.K. Qoliyan builds web products and AI tools, teaches developers, and shares free tools. Book a free 20-minute call.';

export const metadata: Metadata = {
  metadataBase: new URL('https://gholian.ir'),
  title: { default: title, template: '%s | M.K. Qoliyan' },
  description,
  openGraph: { title, description, url: '/', type: 'website', images: ['/portraite.jpg'] },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#2340b8',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${persian.variable}`}>
      <body>{children}</body>
    </html>
  );
}
