import { About, Contact, Hero, Navbar, Skills, Work } from "@/components";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Work />
        <Skills />
        <About />
      </main>
      <Contact />
    </>
  );
}
