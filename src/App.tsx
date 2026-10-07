import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Toolbox from './components/Toolbox';
import Projects from './components/Projects';
import Education from './components/Education';
import Achievements from './components/Achievements';
import HowIWork from './components/HowIWork';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-void text-ink font-body selection:bg-teal-400 selection:text-void">
      <Navbar />
      <main className="relative overflow-x-hidden">
        <Hero />
        <About />
        <Skills />
        <Toolbox />
        <Projects />
        <Education />
        <Achievements />
        <HowIWork />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
