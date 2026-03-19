import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: "deep-tissue",
      name: "Deep Tissue Massage",
      description: "Intense, targeted pressure to relieve chronic muscle tension and knots.",
      benefits: ["Relieves chronic pain", "Improves posture", "Reduces muscle tension", "Aids in injury recovery"],
      durations: [
        { time: "60 min", price: "₦35,000" },
        { time: "90 min", price: "₦50,000" }
      ],
      image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "swedish",
      name: "Swedish Massage",
      description: "Gentle, flowing strokes designed to relax the entire body and improve circulation.",
      benefits: ["Deep relaxation", "Improves circulation", "Reduces stress hormones", "Enhances sleep quality"],
      durations: [
        { time: "60 min", price: "₦30,000" },
        { time: "90 min", price: "₦45,000" }
      ],
      image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "couples",
      name: "Couples Massage",
      description: "A shared relaxation experience for you and your partner in the comfort of your home.",
      benefits: ["Shared bonding experience", "Simultaneous relaxation", "Customizable for each person", "Perfect for anniversaries"],
      durations: [
        { time: "60 min", price: "₦65,000" },
        { time: "90 min", price: "₦90,000" }
      ],
      image: "https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=800&auto=format&fit=crop"
    }
  ];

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
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-brand-black/70 max-w-2xl mx-auto"
          >
            Choose from our range of premium mobile massage therapies. We bring the luxury spa experience directly to your doorstep.
          </motion.p>
        </div>

        {/* Services List */}
        <div className="space-y-24 mb-24">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              <div className="w-full lg:w-1/2">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <img src={service.image} alt={service.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-green-dark mb-4">{service.name}</h2>
                <p className="text-brand-black/70 mb-8 text-lg">{service.description}</p>
                
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-brand-green-dark mb-4 uppercase tracking-wider text-sm">Key Benefits</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="w-5 h-5 text-brand-gold shrink-0 mr-2" />
                        <span className="text-brand-black/80">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-brand-green/10 mb-8 flex flex-col sm:flex-row gap-6 justify-between items-center">
                  <div className="flex gap-8 w-full sm:w-auto">
                    {service.durations.map((duration, i) => (
                      <div key={i} className="text-center sm:text-left">
                        <p className="text-sm text-brand-black/50 uppercase tracking-wider">{duration.time}</p>
                        <p className="text-2xl font-serif font-bold text-brand-green-dark">{duration.price}</p>
                      </div>
                    ))}
                  </div>
                  <Link 
                    to={`/booking?service=${service.id}`}
                    className="w-full sm:w-auto px-8 py-3 bg-brand-green text-brand-beige text-center font-semibold rounded-full hover:bg-brand-green-light transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Packages Comparison */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-brand-green-dark rounded-3xl p-8 md:p-12 text-brand-beige overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="text-center mb-12 relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Home Spa Packages</h2>
            <p className="text-brand-beige/70 max-w-2xl mx-auto">Elevate your experience with our curated wellness packages.</p>
          </div>

          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-brand-beige/20">
                  <th className="py-4 px-6 font-serif text-xl text-brand-gold">Features</th>
                  <th className="py-4 px-6 font-serif text-xl text-center">The Essential<br/><span className="text-sm font-sans font-normal text-brand-beige/70">₦45,000</span></th>
                  <th className="py-4 px-6 font-serif text-xl text-center bg-brand-gold/10 rounded-t-xl">The Luxury<br/><span className="text-sm font-sans font-normal text-brand-beige/70">₦75,000</span></th>
                  <th className="py-4 px-6 font-serif text-xl text-center">The Ultimate<br/><span className="text-sm font-sans font-normal text-brand-beige/70">₦120,000</span></th>
                </tr>
              </thead>
              <tbody className="text-sm md:text-base">
                <tr className="border-b border-brand-beige/10">
                  <td className="py-4 px-6">60 Min Massage (Any type)</td>
                  <td className="py-4 px-6 text-center"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                  <td className="py-4 px-6 text-center bg-brand-gold/10"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                  <td className="py-4 px-6 text-center"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                </tr>
                <tr className="border-b border-brand-beige/10">
                  <td className="py-4 px-6">Aromatherapy Oils</td>
                  <td className="py-4 px-6 text-center"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                  <td className="py-4 px-6 text-center bg-brand-gold/10"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                  <td className="py-4 px-6 text-center"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                </tr>
                <tr className="border-b border-brand-beige/10">
                  <td className="py-4 px-6">Full Body Scrub</td>
                  <td className="py-4 px-6 text-center text-brand-beige/30">-</td>
                  <td className="py-4 px-6 text-center bg-brand-gold/10"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                  <td className="py-4 px-6 text-center"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                </tr>
                <tr className="border-b border-brand-beige/10">
                  <td className="py-4 px-6">Mini Facial</td>
                  <td className="py-4 px-6 text-center text-brand-beige/30">-</td>
                  <td className="py-4 px-6 text-center bg-brand-gold/10"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                  <td className="py-4 px-6 text-center"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                </tr>
                <tr>
                  <td className="py-4 px-6">Hot Stone Therapy</td>
                  <td className="py-4 px-6 text-center text-brand-beige/30">-</td>
                  <td className="py-4 px-6 text-center bg-brand-gold/10 rounded-b-xl text-brand-beige/30">-</td>
                  <td className="py-4 px-6 text-center"><Check className="w-5 h-5 mx-auto text-brand-gold" /></td>
                </tr>
                <tr>
                  <td className="py-6 px-6"></td>
                  <td className="py-6 px-6 text-center">
                    <Link to="/booking?package=essential" className="inline-block px-6 py-2 border border-brand-beige text-brand-beige rounded-full hover:bg-brand-beige hover:text-brand-green-dark transition-colors text-sm">Book</Link>
                  </td>
                  <td className="py-6 px-6 text-center">
                    <Link to="/booking?package=luxury" className="inline-block px-6 py-2 bg-brand-gold text-brand-green-dark font-semibold rounded-full hover:bg-brand-gold-light transition-colors text-sm shadow-lg">Book</Link>
                  </td>
                  <td className="py-6 px-6 text-center">
                    <Link to="/booking?package=ultimate" className="inline-block px-6 py-2 border border-brand-beige text-brand-beige rounded-full hover:bg-brand-beige hover:text-brand-green-dark transition-colors text-sm">Book</Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
