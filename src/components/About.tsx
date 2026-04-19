import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-24 bg-charcoal-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 text-sm tracking-widest uppercase font-semibold mb-3 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif text-nude-100 mb-6">Elevating Grooming in Faisal Town Lahore</h2>
            <p className="text-nude-300 text-lg mb-6 font-light leading-relaxed">
              At Farhat Beauty Studio, we believe that personal grooming is an art form. Located in the heart of Faisal Town, we have established ourselves as the premier destination for those who demand excellence.
            </p>
            <p className="text-nude-300 text-lg mb-8 font-light leading-relaxed">
              Our team of master stylists and skincare experts use only the finest international products, ensuring every visit leaves you feeling rejuvenated, confident, and impeccably styled. Experience the perfect blend of traditional techniques and modern luxury.
            </p>
            
            <div className="grid grid-cols-2 gap-8 border-t border-charcoal-700 pt-8">
              <div>
                <div className="text-3xl font-serif text-gold-500 mb-2">10+</div>
                <div className="text-sm text-nude-400 uppercase tracking-wider">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-serif text-gold-500 mb-2">2</div>
                <div className="text-sm text-nude-400 uppercase tracking-wider">Premium Locations</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1200&auto=format&fit=crop" 
              alt="Salon Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 border border-gold-500/30 m-4 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
