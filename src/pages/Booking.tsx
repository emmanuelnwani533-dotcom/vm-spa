import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, User, Phone } from 'lucide-react';

export default function Booking() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    service: 'Deep Tissue Massage',
    date: '',
    time: ''
  });

  // Pre-select service based on URL params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const serviceParam = params.get('service');
    const packageParam = params.get('package');

    if (serviceParam === 'deep-tissue') setFormData(prev => ({ ...prev, service: 'Deep Tissue Massage' }));
    if (serviceParam === 'swedish') setFormData(prev => ({ ...prev, service: 'Swedish Massage' }));
    if (serviceParam === 'couples') setFormData(prev => ({ ...prev, service: 'Couples Massage' }));
    
    if (packageParam === 'essential') setFormData(prev => ({ ...prev, service: 'The Essential Package' }));
    if (packageParam === 'luxury') setFormData(prev => ({ ...prev, service: 'The Luxury Package' }));
    if (packageParam === 'ultimate') setFormData(prev => ({ ...prev, service: 'The Ultimate Package' }));
  }, [location]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const phoneNumber = "2348000000000"; // Replace with actual number
    const message = `*New Booking Request*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Location:* ${formData.location}%0A*Service:* ${formData.service}%0A*Date:* ${formData.date}%0A*Time:* ${formData.time}%0A%0APlease confirm availability.`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="pt-24 pb-16 bg-brand-beige min-h-screen flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="bg-brand-green-dark p-8 md:p-12 text-center">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-brand-gold mb-4">Book Your Session</h1>
            <p className="text-brand-beige/80">Fill out the form below and we'll confirm your appointment via WhatsApp instantly.</p>
          </div>

          <div className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-brand-green-dark mb-2">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-brand-green-light/50" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-brand-green/20 rounded-xl focus:ring-brand-gold focus:border-brand-gold bg-brand-beige/30"
                      placeholder="Jane Doe"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-brand-green-dark mb-2">Phone Number (WhatsApp)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-brand-green-light/50" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-brand-green/20 rounded-xl focus:ring-brand-gold focus:border-brand-gold bg-brand-beige/30"
                      placeholder="+234 800 000 0000"
                    />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-brand-green-dark mb-2">Full Address (Home/Hotel/Office)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-brand-green-light/50" />
                  </div>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-3 border border-brand-green/20 rounded-xl focus:ring-brand-gold focus:border-brand-gold bg-brand-beige/30"
                    placeholder="123 Admiralty Way, Lekki Phase 1"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-brand-green-dark mb-2">Select Service</label>
                <select
                  id="service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 border border-brand-green/20 rounded-xl focus:ring-brand-gold focus:border-brand-gold bg-brand-beige/30"
                >
                  <optgroup label="Massages">
                    <option value="Deep Tissue Massage">Deep Tissue Massage</option>
                    <option value="Swedish Massage">Swedish Massage</option>
                    <option value="Couples Massage">Couples Massage</option>
                  </optgroup>
                  <optgroup label="Packages">
                    <option value="The Essential Package">The Essential Package</option>
                    <option value="The Luxury Package">The Luxury Package</option>
                    <option value="The Ultimate Package">The Ultimate Package</option>
                  </optgroup>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Date */}
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-brand-green-dark mb-2">Preferred Date</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-brand-green-light/50" />
                    </div>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-brand-green/20 rounded-xl focus:ring-brand-gold focus:border-brand-gold bg-brand-beige/30"
                    />
                  </div>
                </div>

                {/* Time */}
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-brand-green-dark mb-2">Preferred Time</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Clock className="h-5 w-5 text-brand-green-light/50" />
                    </div>
                    <input
                      type="time"
                      id="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-brand-green/20 rounded-xl focus:ring-brand-gold focus:border-brand-gold bg-brand-beige/30"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full flex justify-center py-4 px-4 border border-transparent rounded-full shadow-sm text-lg font-bold text-brand-green-dark bg-brand-gold hover:bg-brand-gold-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-gold transition-colors"
                >
                  Confirm via WhatsApp
                </button>
                <p className="text-center text-sm text-brand-black/50 mt-4">
                  You will be redirected to WhatsApp to finalize your booking. No payment required now.
                </p>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
