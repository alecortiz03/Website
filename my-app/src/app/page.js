import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HeroSection from './components/HeroSection/HeroSection';

export default function Home() {
  return (
    <div className="pageWrapper">
      <Navbar />
      <main className="mainContent">
        <HeroSection />
      </main>
      <Footer />
    </div>
  );
}