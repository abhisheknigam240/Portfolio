import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Accomplishments from './components/Accomplishments';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <Education />
        <Projects />
        <Skills />
        <Accomplishments />
      </main>
      <Footer />
    </div>
  );
}

export default App;
