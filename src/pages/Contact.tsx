import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  const phoneNumber = "2348000000000";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hi, I want to book a massage")}`;

  return (
    <div className="pt-24 pb-16 bg-brand-beige min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20 mt-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold text-brand-green-dark mb-6"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-brand-black/70 max-w-2xl mx-auto"
          >
            Have questions or ready to book? We're here to help you schedule your perfect relaxation experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-xl"
          >
            <h2 className="text-3xl font-serif font-bold text-brand-green-dark mb-8">Contact Information</h2>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-brand-green-dark">Phone</h3>
                  <p className="text-brand-black/70 mt-1">+234 800 000 0000</p>
                  <p className="text-sm text-brand-black/50 mt-1">Mon-Sun, 8am - 8pm</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-brand-green-dark">WhatsApp</h3>
                  <p className="text-brand-black/70 mt-1">Fastest response time</p>
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-brand-gold font-medium hover:text-brand-gold-dark transition-colors"
                  >
                    Chat with us &rarr;
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-brand-green-dark">Email</h3>
                  <p className="text-brand-black/70 mt-1">hello@vmmobilemassage.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Service Areas */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-brand-green-dark p-8 md:p-12 rounded-3xl shadow-xl text-brand-beige relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-serif font-bold text-brand-gold mb-8">Service Areas</h2>
              <p className="text-brand-beige/80 mb-8">
                We currently provide mobile massage services exclusively to the following areas in Lagos to ensure prompt and premium service:
              </p>
              
              <ul className="space-y-4 mb-12">
                {[
                  "Lekki Phase 1 & 2",
                  "Victoria Island (VI)",
                  "Ikoyi",
                  "Ajah (Selected areas)",
                  "Oniru"
                ].map((area, idx) => (
                  <li key={idx} className="flex items-center text-lg">
                    <MapPin className="w-5 h-5 text-brand-gold mr-3" />
                    {area}
                  </li>
                ))}
              </ul>

              <div className="bg-brand-green p-6 rounded-2xl border border-brand-beige/10">
                <div className="flex items-center mb-2">
                  <Clock className="w-5 h-5 text-brand-gold mr-2" />
                  <h3 className="font-semibold text-brand-beige">Operating Hours</h3>
                </div>
                <p className="text-sm text-brand-beige/70">
                  First appointment: 8:00 AM<br/>
                  Last appointment: 7:00 PM<br/>
                  Open 7 days a week.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
