import React from 'react';
import { ThemeProvider } from './context/ThemeProvider';
import CustomCursor from './components/CustomCursor';
import Canvas3D from './components/Canvas3D';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 overflow-x-hidden">
        {/* Stylish Interactive Cyber Custom Cursor */}
        <CustomCursor />

        {/* Interactive 3D Background Canvas */}
        <Canvas3D />

        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
