import { Navbar, Hero, Work, About, Skills, GithubStats, Contact } from '@/components';
import '../styles/globals.css';

export default function Home() {
  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Work />
        <About />
        <Skills />
        <GithubStats />
        <Contact />
      </main>
    </>
  );
}
