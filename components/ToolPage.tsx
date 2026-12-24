import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface ToolPageProps {
  title: string;
  intro: string;
  children: React.ReactNode;
}

const ToolPage: React.FC<ToolPageProps> = ({ title, intro, children }) => (
  <div className="flex min-h-screen flex-col bg-suit">
    <header className="px-[max(5vw,16px)] pt-5 text-white">
      <Navbar />
      <div className="wrap pb-11 pt-12">
        <h1 className="section-title mb-3">{title}</h1>
        <p className="max-w-[42em]">{intro}</p>
      </div>
    </header>
    <main className="band flex-1 bg-tint">
      <div className="wrap">{children}</div>
    </main>
    <div className="pt-8">
      <Footer />
    </div>
  </div>
);

export default ToolPage;
