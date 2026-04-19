import { motion } from 'motion/react';

export function FinalCTA({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section className="py-32 bg-charcoal-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1200&auto=format&fit=crop" 
          alt="Luxury Salon" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/80 to-transparent" />
      </div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-serif text-nude-100 mb-8">
            Ready for Your <br />
            <span className="italic text-gold-500">Transformation?</span>
          </h2>
          <p className="text-nude-300 text-lg md:text-xl mb-12 font-light max-w-2xl mx-auto">
            Join the elite circle of clients who trust Farhat Beauty Studio for their grooming and beauty needs.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={onBookClick}
              className="w-full sm:w-auto px-10 py-5 bg-gold-500 text-charcoal-900 font-semibold hover:bg-nude-100 transition-colors duration-300 text-sm tracking-widest uppercase"
            >
              Book Appointment
            </button>
            <a 
              href="tel:03210548888"
              className="w-full sm:w-auto px-10 py-5 border border-nude-300 text-nude-100 font-semibold hover:bg-nude-100 hover:text-charcoal-900 transition-colors duration-300 text-sm tracking-widest uppercase"
            >
              Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
