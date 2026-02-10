import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Achievements from './sections/Achievements';
import Certificates from './sections/Certificates';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Background from './components/Background';

function App() {
  const [backgroundEnabled, setBackgroundEnabled] = useState(true);

  return (
    <>
      <div className="fixed inset-0 z-0">
        <Background enabled={backgroundEnabled} />
      </div>
      
      <div className="relative z-10 min-h-screen">
        <Navbar 
          backgroundEnabled={backgroundEnabled} 
          setBackgroundEnabled={setBackgroundEnabled} 
        />
        <main className="container mx-auto px-6 py-4">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Achievements />
          <Certificates />
          <Education />
          <Contact />
        </main>
        
        <footer className="py-8 text-center text-gray-500 text-sm glass mt-20">
          <p>© {new Date().getFullYear()} Sachin Kumar. Built with React & Tailwind.</p>
        </footer>
      </div>
    </>
  );
}

export default App;
