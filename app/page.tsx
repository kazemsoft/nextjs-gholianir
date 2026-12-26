import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Library from '../components/Library';
import Answers from '../components/Answers';
import CallRequest from '../components/CallRequest';
import Footer from '../components/Footer';

// Rebuild once a day so the experience timeline keeps up with today's date.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <header className="bg-suit px-[max(5vw,16px)] pb-16 pt-5 text-white">
        <Navbar />
        <Hero />
      </header>
      <main>
        <Stats />
        <Services />
        <Projects />
        <Experience today={new Date().toISOString()} />
        <Library />
        <Answers />
        <CallRequest />
      </main>
      <Footer />
    </>
  );
}
