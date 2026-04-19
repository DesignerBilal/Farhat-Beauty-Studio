import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Star, Users, Award } from 'lucide-react';

export function Hero({ onBookClick }: { onBookClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative min-h-screen w-full overflow-hidden bg-charcoal-900 flex items-center">
      {/* Background with Parallax and Scale */}
      <motion.div 
        style={{ y, opacity, scale }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900 via-charcoal-900/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop"
          alt="Luxury Salon Interior"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-32 sm:pt-40 lg:pt-52">
        {/* Main Content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="h-[1px] w-12 bg-gold-500" />
              <span className="text-gold-500 tracking-[0.4em] text-[10px] md:text-xs uppercase font-bold">
                Faisal Town, Lahore
              </span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-nude-100 mb-8 leading-[0.9] tracking-tighter">
              Where Beauty <br />
              <span className="italic text-nude-400 font-light">Meets</span> <br />
              <span className="text-gold-500">Precision</span>
            </h1>

            <p className="text-nude-300 text-lg md:text-xl max-w-xl mb-12 font-light leading-relaxed opacity-80">
              Experience the pinnacle of grooming and beauty in Lahore. Our master stylists blend international techniques with personalized care.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start gap-6 mt-20 mb-16">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onBookClick}
                className="group relative px-10 py-5 bg-gold-500 text-charcoal-900 font-bold overflow-hidden transition-all duration-300"
              >
                <span className="relative z-10 text-[11px] uppercase tracking-[0.2em]">Book Appointment</span>
                <div className="absolute inset-0 bg-nude-100 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </motion.button>
              
              <motion.a
                href="#services"
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 text-nude-100 font-bold text-[11px] uppercase tracking-[0.2em] group"
              >
                Explore Services
                <span className="w-10 h-[1px] bg-nude-400 group-hover:w-16 group-hover:bg-gold-500 transition-all duration-300" />
              </motion.a>
            </div>

            {/* Client List - Now part of the flow on mobile for better spacing */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="flex items-center gap-4 md:hidden mb-12"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-charcoal-900 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="Client" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-nude-500">
                Join <span className="text-nude-200 font-bold">1,200+</span> members
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Interactive Floating Elements */}
        <div className="lg:col-span-5 relative hidden lg:block h-[600px]">
          {/* Floating Rating Card */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -5 }}
            animate={{ opacity: 1, y: 0, rotate: -5 }}
            transition={{ delay: 0.8, duration: 1 }}
            whileHover={{ y: -10, rotate: 0, transition: { duration: 0.3 } }}
            className="absolute top-10 right-0 bg-charcoal-800/80 backdrop-blur-xl border border-charcoal-700 p-6 shadow-2xl z-30 w-64"
          >
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
              ))}
            </div>
            <p className="text-nude-100 font-serif italic text-lg mb-4">"The most premium salon experience in Faisal Town."</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-charcoal-700 overflow-hidden">
                <img src="https://i.pravatar.cc/100?u=1" alt="Client" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-xs font-bold text-nude-100">Hamza Ahmed</p>
                <p className="text-[10px] text-nude-500 uppercase tracking-widest">Faisal Town</p>
              </div>
            </div>
          </motion.div>

          {/* Floating Stats Badge */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ 
              opacity: 1, 
              x: 0,
              y: [0, -20, 0],
            }}
            transition={{ 
              opacity: { delay: 1.2, duration: 1 },
              x: { delay: 1.2, duration: 1 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute bottom-20 left-0 bg-gold-500 p-6 shadow-2xl z-30 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-charcoal-900 flex items-center justify-center">
              <Users className="w-6 h-6 text-gold-500" />
            </div>
            <div>
              <p className="text-2xl font-serif text-charcoal-900 leading-none">10k+</p>
              <p className="text-[10px] font-bold text-charcoal-800 uppercase tracking-widest">Happy Clients</p>
            </div>
          </motion.div>

          {/* Floating Award Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            whileHover={{ scale: 1.1 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-gold-500/30 flex items-center justify-center backdrop-blur-sm z-20"
          >
            <div className="text-center">
              <Award className="w-8 h-8 text-gold-500 mx-auto mb-1" />
              <p className="text-[8px] font-bold text-nude-400 uppercase tracking-[0.2em]">Excellence<br/>Award 2024</p>
            </div>
          </motion.div>

          {/* Decorative Circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-charcoal-800 rounded-full pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-charcoal-800/50 rounded-full pointer-events-none" />
        </div>
      </div>

      {/* Bottom Decorative Element */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-36 left-6 md:left-12 z-20 hidden md:flex items-center gap-4"
      >
        <div className="flex -space-x-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-10 h-10 rounded-full border-2 border-charcoal-900 overflow-hidden">
              <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="Client" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-nude-500">
          Join <span className="text-nude-200 font-bold">1,200+</span> members this month
        </p>
      </motion.div>
    </section>
  );
}
