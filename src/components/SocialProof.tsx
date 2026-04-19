import { motion } from 'motion/react';

export function SocialProof() {
  return (
    <section className="py-12 bg-charcoal-800 border-y border-charcoal-700 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <p className="text-sm text-nude-400 uppercase tracking-widest mb-8 text-center">
          Trusted by 1000+ clients across Faisal Town Lahore
        </p>
        
        <div className="relative w-full flex overflow-x-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 20 }}
            className="flex whitespace-nowrap gap-16 md:gap-32 items-center"
          >
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-16 md:gap-32 items-center">
                <div className="flex items-center gap-3">
                  <div className="flex text-gold-500 text-xl">★★★★★</div>
                  <span className="text-nude-200 font-serif italic text-lg">"Best fade in Lahore"</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex text-gold-500 text-xl">★★★★★</div>
                  <span className="text-nude-200 font-serif italic text-lg">"Premium facial experience"</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex text-gold-500 text-xl">★★★★★</div>
                  <span className="text-nude-200 font-serif italic text-lg">"Highly professional staff"</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex text-gold-500 text-xl">★★★★★</div>
                  <span className="text-nude-200 font-serif italic text-lg">"Luxury ambiance"</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
