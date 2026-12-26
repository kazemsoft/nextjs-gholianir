import { Vazirmatn } from 'next/font/google';
import { display, text } from '../fonts';
import { siteMetadata, siteViewport } from '../metadata';
import '../globals.css';

const persian = Vazirmatn({ subsets: ['arabic'], variable: '--font-persian' });

export const metadata = siteMetadata('fa');
export const viewport = siteViewport;

export default function PersianLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${display.variable} ${text.variable} ${persian.variable}`}>
      <body>{children}</body>
    </html>
  );
}
