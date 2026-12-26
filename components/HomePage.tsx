import Navbar from './Navbar';
import Hero from './Hero';
import Stats from './Stats';
import Services from './Services';
import Projects from './Projects';
import Experience from './Experience';
import Library from './Library';
import Answers from './Answers';
import CallRequest from './CallRequest';
import Footer from './Footer';
import { LangProps } from '../i18n';

export default function HomePage({ lang }: LangProps) {
  return (
    <>
      <header className="bg-suit px-[max(5vw,16px)] pb-16 pt-5 text-white">
        <Navbar lang={lang} />
        <Hero lang={lang} />
      </header>
      <main>
        <Stats lang={lang} />
        <Services lang={lang} />
        <Projects lang={lang} />
        <Experience lang={lang} today={new Date().toISOString()} />
        <Library lang={lang} />
        <Answers lang={lang} />
        <CallRequest lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
