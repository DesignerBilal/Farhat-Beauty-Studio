import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold-500 text-sm tracking-widest uppercase font-semibold mb-3 block">Visit Us</span>
            <h2 className="text-4xl md:text-5xl font-serif text-nude-100 mb-10">Experience Luxury</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
                <div>
                  <h4 className="text-nude-100 font-semibold mb-1">Faisal Town Branch</h4>
                  <p className="text-nude-400 text-sm leading-relaxed">831-C, Faisal Town, Lahore, Pakistan</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
                <div>
                  <h4 className="text-nude-100 font-semibold mb-1">Phone</h4>
                  <a href="tel:03210548888" className="text-nude-400 text-sm hover:text-gold-500 transition-colors">0321 0548888</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
                <div>
                  <h4 className="text-nude-100 font-semibold mb-1">Email</h4>
                  <a href="mailto:info@farhatbeautystudio.com" className="text-nude-400 text-sm hover:text-gold-500 transition-colors">info@farhatbeautystudio.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
                <div>
                  <h4 className="text-nude-100 font-semibold mb-1">Hours</h4>
                  <p className="text-nude-400 text-sm">Open Daily: 10:00 AM – 8:00 PM</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 flex gap-4">
              <a 
                href="tel:03210548888"
                className="px-8 py-4 bg-gold-500 text-charcoal-900 font-semibold hover:bg-nude-100 transition-colors text-sm tracking-wide uppercase"
              >
                Call Now
              </a>
              <a 
                href="https://wa.me/923210548888"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-nude-300 text-nude-100 font-semibold hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-colors text-sm tracking-wide uppercase flex items-center gap-2"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[500px] bg-charcoal-900 border border-charcoal-700 p-2"
          >
            {/* Embedded Google Map Placeholder - using a styled iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.016629910243!2d74.3789!3d31.4688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919060000000001%3A0x0!2sDHA%20Phase%201%2C%20Lahore!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(100%) contrast(1.2) opacity(0.8)' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
