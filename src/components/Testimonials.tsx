import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ali Raza',
    area: 'Faisal Town',
    text: 'The best fade I have ever gotten in Lahore. The attention to detail is unmatched, and the ambiance makes you feel like royalty.',
  },
  {
    name: 'Zainab T.',
    area: 'Johar Town',
    text: 'Their whitening facial completely transformed my skin before my wedding. Highly professional staff and extremely clean environment.',
  },
  {
    name: 'Omer Farooq',
    area: 'Gulberg',
    text: 'Worth every penny. The executive grooming package is my monthly ritual now. Farhat Beauty Studio sets the standard for luxury salons in Pakistan.',
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-charcoal-900 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[200px] text-charcoal-800 font-serif leading-none opacity-50 pointer-events-none">
        "
      </div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <Quote className="w-12 h-12 text-gold-500 mx-auto mb-8 opacity-50" />
        
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="min-h-[200px]"
        >
          <p className="text-2xl md:text-3xl font-serif text-nude-200 leading-relaxed mb-8 italic">
            "{testimonials[currentIndex].text}"
          </p>
          <div>
            <h4 className="text-gold-500 font-semibold tracking-wider uppercase text-sm mb-1">
              {testimonials[currentIndex].name}
            </h4>
            <span className="text-nude-400 text-xs tracking-widest uppercase">
              {testimonials[currentIndex].area}
            </span>
          </div>
        </motion.div>

        <div className="flex items-center justify-center gap-6 mt-12">
          <button 
            onClick={prev}
            className="w-12 h-12 rounded-full border border-charcoal-700 flex items-center justify-center text-nude-300 hover:text-gold-500 hover:border-gold-500 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'bg-gold-500 w-6' : 'bg-charcoal-700'
                }`}
              />
            ))}
          </div>
          <button 
            onClick={next}
            className="w-12 h-12 rounded-full border border-charcoal-700 flex items-center justify-center text-nude-300 hover:text-gold-500 hover:border-gold-500 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
