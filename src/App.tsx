/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { Services } from './components/Services';
import { Packages } from './components/Packages';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const cursorX = useSpring(0, { damping: 20, stiffness: 250 });
  const cursorY = useSpring(0, { damping: 20, stiffness: 250 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY]);

  const handleBookClick = () => {
    setIsBookingModalOpen(true);
  };

  return (
    <div className="bg-charcoal-900 min-h-screen font-sans text-nude-200 selection:bg-gold-500 selection:text-charcoal-900 overflow-x-hidden">
      {/* Custom Cursor */}
      <motion.div 
        className="custom-cursor hidden lg:block"
        style={{ x: cursorX, y: cursorY }}
      />
      <motion.div 
        className="custom-cursor-dot hidden lg:block"
        style={{ x: mousePos.x - 2, y: mousePos.y - 2 }}
      />

      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gold-500 origin-left z-[100]"
        style={{ scaleX: scrollYProgress }}
      />

      <Navbar onBookClick={handleBookClick} />
      
      <main>
        <Hero onBookClick={handleBookClick} />
        <SocialProof />
        <Services onBookClick={handleBookClick} />
        <Packages onBookClick={handleBookClick} />
        <About />
        <Gallery />
        <Testimonials />
        <Contact />
        <FinalCTA onBookClick={handleBookClick} />
      </main>

      <Footer />
      
      <FloatingWhatsApp />
      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}

