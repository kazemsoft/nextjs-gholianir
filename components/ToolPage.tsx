import React from 'react';
import { LangProps, TEXT } from '../i18n';
import Navbar from './Navbar';
import Footer from './Footer';

interface ToolPageProps extends LangProps {
  tool: 'textTool' | 'dateTool';
  children: React.ReactNode;
}

const ToolPage: React.FC<ToolPageProps> = ({ lang, tool, children }) => (
  <div className="flex min-h-screen flex-col bg-suit">
    <header className="px-[max(5vw,16px)] pt-5 text-white">
      <Navbar lang={lang} />
      <div className="wrap pb-11 pt-12">
        <h1 className="section-title mb-3">{TEXT[lang][tool].title}</h1>
        <p className="max-w-[42em]">{TEXT[lang][tool].intro}</p>
      </div>
    </header>
    <main className="band flex-1 bg-tint">
      <div className="wrap">{children}</div>
    </main>
    <div className="pt-8">
      <Footer lang={lang} />
    </div>
  </div>
);

export default ToolPage;
