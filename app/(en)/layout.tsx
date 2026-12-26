import { Vazirmatn } from 'next/font/google';
import { display, text } from '../fonts';
import { siteMetadata, siteViewport } from '../metadata';
import '../globals.css';

const persian = Vazirmatn({ subsets: ['arabic'], variable: '--font-persian', preload: false });

export const metadata = siteMetadata('en');
export const viewport = siteViewport;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${display.variable} ${text.variable} ${persian.variable}`}>
      <body>{children}</body>
    </html>
  );
}
