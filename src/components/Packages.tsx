import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Executive Grooming',
    price: 'Rs. 3,500',
    description: 'The essential refresh for the modern gentleman.',
    features: ['Premium Haircut & Styling', 'Beard Sculpting / Hot Towel Shave', 'Hair Wash & Conditioning', 'Shoulder Massage'],
    popular: false,
  },
  {
    name: 'The Royal Treatment',
    price: 'Rs. 8,500',
    description: 'Our signature package for ultimate relaxation and glow.',
    features: ['Haircut & Premium Styling', 'Whitening Facial Treatment', 'Manicure & Pedicure', 'Black Mask & Scrub'],
    popular: true,
  },
  {
    name: 'Bridal / Groom Prep',
    price: 'Custom',
    description: 'Complete transformation for your special day.',
    features: ['Advanced Skin Whitening', 'Full Body Waxing / Grooming', 'Hair Color & Treatment', 'Priority Booking'],
    popular: false,
  }
];

export function Packages({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section id="packages" className="py-24 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-gold-500 text-sm tracking-widest uppercase font-semibold mb-3 block">Exclusive Offers</span>
          <h2 className="text-4xl md:text-5xl font-serif text-nude-100">Signature Packages</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative p-8 md:p-6 lg:p-8 border ${
                pkg.popular ? 'border-gold-500 bg-charcoal-900' : 'border-charcoal-700 bg-charcoal-900/50'
              } flex flex-col group hover:border-gold-500/50 transition-colors duration-500 ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold-500 text-charcoal-900 px-4 py-1 text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-serif text-nude-100 mb-2">{pkg.name}</h3>
              <p className="text-nude-400 text-sm mb-6 h-10">{pkg.description}</p>
              <div className="text-3xl font-serif text-gold-500 mb-8">{pkg.price}</div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start text-nude-300 text-sm">
                    <Check className="w-5 h-5 text-gold-500 mr-3 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={onBookClick}
                className={`w-full py-4 text-sm font-semibold uppercase tracking-wider transition-colors duration-300 ${
                  pkg.popular 
                    ? 'bg-gold-500 text-charcoal-900 hover:bg-nude-100' 
                    : 'border border-nude-300 text-nude-100 hover:bg-nude-100 hover:text-charcoal-900'
                }`}
              >
                Select Package
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
