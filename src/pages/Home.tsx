import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, ShieldCheck, Sparkles, CalendarCheck, Home as HomeIcon, Heart } from 'lucide-react';

export default function Home() {
  const phoneNumber = "2348000000000";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hi, I want to book a massage")}`;

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury Spa Massage" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-green-dark/60 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold text-brand-beige mb-6 leading-tight"
          >
            Relax. Recharge. <br/><span className="text-brand-gold italic font-light">We Come to You.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-beige/90 mb-10 max-w-2xl mx-auto font-light tracking-wide"
          >
            Professional mobile massage therapy at your home, hotel, or office in Lekki, VI, and Ikoyi.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/booking" 
              className="w-full sm:w-auto px-8 py-4 bg-brand-gold text-brand-green-dark font-semibold rounded-full hover:bg-brand-gold-light transition-all transform hover:scale-105 shadow-lg text-lg"
            >
              Book Now
            </Link>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-brand-beige text-brand-beige font-semibold rounded-full hover:bg-brand-beige/10 transition-all text-lg"
            >
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-brand-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-serif text-brand-green-dark mb-4">Trusted by 100+ High-Profile Clients</h2>
            <div className="flex justify-center items-center gap-1 text-brand-gold">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "The most relaxing experience I've had in Lagos. They brought everything, I just had to lay down.", author: "Sarah T., Lekki" },
              { text: "Perfect after a long week of meetings. Professional, punctual, and incredibly skilled.", author: "David O., Victoria Island" },
              { text: "Booked a couples massage for our anniversary. The setup transformed our living room into a 5-star spa.", author: "Amina & John, Ikoyi" }
            ].map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-brand-green/5"
              >
                <p className="text-brand-black/70 italic mb-6">"{review.text}"</p>
                <p className="font-semibold text-brand-green-dark">- {review.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-brand-green-dark text-brand-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Signature Services</h2>
            <p className="text-brand-beige/70 max-w-2xl mx-auto">Tailored treatments designed to melt away stress and restore your body's natural balance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Deep Tissue", desc: "Intense pressure for chronic muscle tension.", img: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop" },
              { title: "Swedish", desc: "Gentle, flowing strokes for ultimate relaxation.", img: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop" },
              { title: "Couples", desc: "Shared relaxation experience in your space.", img: "https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=800&auto=format&fit=crop" },
              { title: "Home Spa", desc: "Complete package with scrubs and facials.", img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop" }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative rounded-2xl overflow-hidden bg-brand-green"
              >
                <div className="aspect-[4/5] relative">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark via-brand-green-dark/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <h3 className="text-2xl font-serif font-semibold mb-2 text-brand-gold">{service.title}</h3>
                    <p className="text-sm text-brand-beige/80 mb-4">{service.desc}</p>
                    <Link to="/booking" className="inline-block text-sm font-semibold uppercase tracking-wider border-b border-brand-gold text-brand-gold pb-1 hover:text-brand-beige hover:border-brand-beige transition-colors">
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="inline-block px-8 py-3 border border-brand-gold text-brand-gold rounded-full hover:bg-brand-gold hover:text-brand-green-dark transition-colors">
              View All Services & Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-brand-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-green-dark mb-4">How It Works</h2>
            <p className="text-brand-black/60 max-w-2xl mx-auto">Your journey to relaxation is just a few clicks away.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-brand-gold/30 z-0"></div>

            {[
              { icon: <Sparkles className="w-8 h-8" />, title: "Choose Service", desc: "Select from our premium massage options." },
              { icon: <CalendarCheck className="w-8 h-8" />, title: "Pick a Time", desc: "Book a slot that fits your busy schedule." },
              { icon: <MapPin className="w-8 h-8" />, title: "We Arrive", desc: "We bring the table, oils, and ambiance." },
              { icon: <Heart className="w-8 h-8" />, title: "You Relax", desc: "Enjoy a luxury spa experience at home." }
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-white shadow-md flex items-center justify-center text-brand-gold mb-6 border-4 border-brand-beige">
                  {step.icon}
                </div>
                <h3 className="text-xl font-serif font-semibold text-brand-green-dark mb-2">{step.title}</h3>
                <p className="text-brand-black/60 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-green-dark mb-6">Why Choose VM Mobile Massage?</h2>
              <p className="text-brand-black/70 mb-8 text-lg">We understand that your time is valuable. That's why we've perfected the art of delivering a 5-star spa experience directly to your door, eliminating the stress of Lagos traffic.</p>
              
              <div className="space-y-6">
                {[
                  { icon: <HomeIcon className="w-6 h-6" />, title: "We come to you", desc: "Zero commute. Zero stress. Pure relaxation." },
                  { icon: <ShieldCheck className="w-6 h-6" />, title: "Certified Therapists", desc: "Vetted, professional, and highly skilled experts." },
                  { icon: <Sparkles className="w-6 h-6" />, title: "Premium Products", desc: "We use only the finest hypoallergenic oils and clean equipment." },
                  { icon: <Clock className="w-6 h-6" />, title: "Flexible Booking", desc: "Same-day appointments available for urgent relief." }
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                        {feature.icon}
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-brand-green-dark">{feature.title}</h4>
                      <p className="text-brand-black/60">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop" alt="Therapist preparing oils" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-brand-gold p-8 rounded-2xl shadow-xl max-w-xs hidden md:block">
                <p className="text-brand-green-dark font-serif text-2xl font-bold mb-2">"The ultimate luxury is time."</p>
                <p className="text-brand-green-dark/80 text-sm">Let us save yours while restoring your body.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-green text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-beige mb-6">Ready to relax?</h2>
          <p className="text-xl text-brand-beige/80 mb-10">Book your session today and transform your space into a sanctuary of wellness.</p>
          <Link 
            to="/booking" 
            className="inline-block px-10 py-5 bg-brand-gold text-brand-green-dark font-bold rounded-full hover:bg-brand-gold-light transition-all transform hover:scale-105 shadow-xl text-xl"
          >
            Book Your Massage Now
          </Link>
        </div>
      </section>
    </div>
  );
}
