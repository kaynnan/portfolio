import React from 'react';
import './styles/App.css';
import Header from './components/layout/Header';
import Hero from './features/Hero/Hero';
import About from './features/About/About';
import Experience from './features/Experience/Experience';
import Skills from './features/Skills/Skills';
import Projects from './features/Projects/Projects';
import Contact from './features/Contact/Contact';

function App() {
  return (
    <div className="App-container">
      <Header />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;