import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Showreel from '@/components/Showreel';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import WhyWorkWithMe from '@/components/WhyWorkWithMe';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Showreel />
      <Experience />
      <Skills />
      <WhyWorkWithMe />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
