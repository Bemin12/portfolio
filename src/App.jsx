import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Bio from './components/Bio';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <Bio />
        <Skills />
        <Education />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
