import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LeadForm } from './components/LeadForm';
import { WhyRequest } from './components/WhyRequest';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Services } from './components/Services';
import { FooterContact } from './components/FooterContact';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        {/* The form overlaps the hero section slightly or sits right below it for max visibility */}
        <LeadForm />
        <WhyRequest />
        <WhyChooseUs />
        <Services />
        <FooterContact />
      </main>
    </div>
  );
}

export default App;