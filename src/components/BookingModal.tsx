import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import React, { useState } from 'react';

export function BookingModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const message = `Hello Farhat Beauty Studio! I would like to book an appointment.
    
Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Date: ${formData.date}
Time: ${formData.time}

Please confirm my booking. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/923210548888?text=${encodedMessage}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal-900/80 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ opacity: 0, y: '100%', scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: '100%', scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-[70] w-full md:max-w-md bg-charcoal-800 border border-charcoal-700 p-8 shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-nude-400 hover:text-gold-500 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-gold-500 text-2xl">✓</span>
                </div>
                <h3 className="text-2xl font-serif text-nude-100 mb-2">Redirecting to WhatsApp...</h3>
                <p className="text-nude-400">We are opening WhatsApp so you can send your booking details directly to us.</p>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <span className="text-gold-500 text-xs tracking-widest uppercase font-semibold mb-2 block">Reservation</span>
                  <h3 className="text-3xl font-serif text-nude-100">Book Appointment</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full Name" 
                      className="w-full bg-charcoal-900 border border-charcoal-700 px-4 py-3 text-nude-200 placeholder:text-nude-500 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number" 
                      className="w-full bg-charcoal-900 border border-charcoal-700 px-4 py-3 text-nude-200 placeholder:text-nude-500 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                  <div>
                    <select 
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-charcoal-900 border border-charcoal-700 px-4 py-3 text-nude-200 focus:outline-none focus:border-gold-500 transition-colors appearance-none"
                    >
                      <option value="" disabled>Select Service</option>
                      <option value="Hair Styling">Hair Styling</option>
                      <option value="Skin & Facial">Skin & Facial</option>
                      <option value="Men's Grooming">Men's Grooming</option>
                      <option value="Signature Package">Signature Package</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      type="date" 
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-charcoal-900 border border-charcoal-700 px-4 py-3 text-nude-200 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                    <input 
                      type="time" 
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full bg-charcoal-900 border border-charcoal-700 px-4 py-3 text-nude-200 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-4 bg-gold-500 text-charcoal-900 font-semibold hover:bg-nude-100 transition-colors mt-4 uppercase tracking-wider text-sm"
                  >
                    Confirm & Send WhatsApp
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
