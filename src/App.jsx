import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BeforeAfterSection from './components/BeforeAfterSection';
import FourPillarsSection from './components/FourPillarsSection';
import DashboardSection from './components/DashboardSection';
import BuiltForPakistanSection from './components/BuiltForPakistanSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="w-full min-h-screen bg-white text-slate-800 font-sans">
      <Navbar />
      <main>
        <HeroSection />
        <BeforeAfterSection />
        <FourPillarsSection />
        <DashboardSection />
        <BuiltForPakistanSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
