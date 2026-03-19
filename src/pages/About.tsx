import { motion } from 'motion/react';
import { Award, Heart, ShieldCheck } from 'lucide-react';

export default function About() {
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
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-gold font-serif italic max-w-2xl mx-auto"
          >
            "Bringing luxury wellness to your doorstep."
          </motion.p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop" 
              alt="Spa setup" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-green-dark mb-6">Redefining Relaxation in Lagos</h2>
            <div className="space-y-6 text-brand-black/70 text-lg leading-relaxed">
              <p>
                VM Mobile Massage was born out of a simple realization: the stress of commuting to a spa often undoes the relaxation you just received. In a bustling city like Lagos, time and peace are the ultimate luxuries.
              </p>
              <p>
                We decided to change the narrative. Instead of you coming to the oasis, we bring the oasis to you. Whether you're in a high-rise in Victoria Island, a quiet home in Lekki, or a hotel in Ikoyi, we transform your space into a sanctuary.
              </p>
              <p>
                Our mission is to provide an unparalleled, 5-star spa experience without the hassle of traffic, parking, or waiting rooms. You just book, and we handle the rest.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            { icon: <ShieldCheck className="w-8 h-8" />, title: "Certified Excellence", desc: "Every therapist undergoes rigorous vetting and holds professional certifications in advanced massage techniques." },
            { icon: <Heart className="w-8 h-8" />, title: "Personalized Care", desc: "We don't believe in one-size-fits-all. Every session is tailored to your specific body needs and preferences." },
            { icon: <Award className="w-8 h-8" />, title: "Premium Quality", desc: "From our hypoallergenic oils to our ultra-soft linens, every element is chosen for maximum comfort and luxury." }
          ].map((value, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-brand-green/5 text-center"
            >
              <div className="w-16 h-16 mx-auto bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green mb-6">
                {value.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-green-dark mb-4">{value.title}</h3>
              <p className="text-brand-black/60">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-green-dark mb-4">Meet Our Lead Therapists</h2>
          <p className="text-brand-black/70 max-w-2xl mx-auto">Professionals dedicated to your well-being.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {[
            { name: "Grace O.", role: "Lead Deep Tissue Specialist", cert: "Certified Massage Therapist (CMT)", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" },
            { name: "Michael A.", role: "Sports & Recovery Expert", cert: "Licensed Massage Practitioner (LMP)", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" }
          ].map((therapist, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg"
            >
              <div className="aspect-square">
                <img src={therapist.img} alt={therapist.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="p-8 text-center bg-brand-green-dark text-brand-beige">
                <h3 className="text-2xl font-serif font-bold text-brand-gold mb-1">{therapist.name}</h3>
                <p className="text-brand-beige/80 mb-3">{therapist.role}</p>
                <p className="text-xs text-brand-beige/50 uppercase tracking-wider">{therapist.cert}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
