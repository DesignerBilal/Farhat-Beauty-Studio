import { motion } from 'motion/react';
import { Scissors, Sparkles, User, Crown } from 'lucide-react';

const services = [
  {
    title: 'Hair Styling',
    description: 'Precision cuts, fades, and styling tailored to your face shape and lifestyle.',
    icon: Scissors,
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Skin & Facial',
    description: 'Deep cleansing, whitening treatments, and rejuvenating facials for a flawless glow.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Men\'s Grooming',
    description: 'Classic hot towel shaves, beard sculpting, and premium grooming packages.',
    icon: User,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Bridal & Packages',
    description: 'Complete transformation packages for your special day. Manicure, pedicure, and waxing.',
    icon: Crown,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop'
  }
];

export function Services({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section id="services" className="py-24 bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-gold-500 text-sm tracking-widest uppercase font-semibold mb-3 block">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif text-nude-100">Signature Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden bg-charcoal-800 border border-charcoal-700 h-[400px]"
            >
              <div className="absolute inset-0">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-opacity duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/60 to-transparent" />
              </div>
              
              <div className="relative h-full p-8 flex flex-col justify-end">
                <service.icon className="w-10 h-10 text-gold-500 mb-6" />
                <h3 className="text-2xl font-serif text-nude-100 mb-3">{service.title}</h3>
                <p className="text-nude-300 mb-6 max-w-sm">{service.description}</p>
                <button 
                  onClick={onBookClick}
                  className="self-start flex items-center text-sm font-semibold text-gold-500 hover:text-nude-100 transition-colors uppercase tracking-wider"
                >
                  Book Now <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
