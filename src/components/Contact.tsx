import { MapPin, Phone, Mail } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Inquiry received. A representative will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 md:py-40 bg-[#0A0A0A] text-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Information Column */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-sans text-[15px] text-[#C5A059] tracking-[0.4em] uppercase mb-8"
            >
              Contact
            </motion.p>
            <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-10">
              Let's Discuss Your <br />
              <span className="italic">Portfolio Goals</span>
            </h2>
            <p className="font-sans text-white/40 mb-16 leading-relaxed max-w-sm">
              Ready to invest in Africa's real estate market? Our team provides
              personalized guidance for exclusive acquisitions.
            </p>

            <div className="space-y-12">
              {[
                { icon: MapPin, label: 'Studio', val: 'Great Soppo, Buea, CM' },
                { icon: Phone, label: 'Direct', val: '+237 6XX XXX XXX' },
                {
                  icon: Mail,
                  label: 'Inquiries',
                  val: 'info@primeventuresholdingsltd.com',
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="p-3 bg-white/5 border border-white/10 group-hover:border-[#C5A059]/50 transition-colors">
                    <item.icon
                      className="w-5 h-5 text-[#C5A059]"
                      strokeWidth={1}
                    />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">
                      {item.label}
                    </p>
                    <p className="font-serif text-lg">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inquiry Form Column */}
          <div className="lg:col-span-7 bg-white/[0.02] p-8 md:p-16 border border-white/5 rounded-lg">
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid md:grid-cols-2 gap-10">
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-white/10 py-3 font-sans text-sm focus:outline-none focus:border-[#C5A059] transition-colors peer placeholder-transparent"
                    placeholder="Name"
                    id="name"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-0 -top-3.5 text-white/30 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#C5A059]"
                  >
                    Full Name
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-white/10 py-3 font-sans text-sm focus:outline-none focus:border-[#C5A059] transition-colors peer placeholder-transparent"
                    placeholder="Email"
                    id="email"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-0 -top-3.5 text-white/30 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#C5A059]"
                  >
                    Email Address
                  </label>
                </div>
              </div>

              <div className="relative">
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-white/10 py-3 font-sans text-sm focus:outline-none focus:border-[#C5A059] transition-colors peer placeholder-transparent resize-none"
                  placeholder="Message"
                  id="message"
                />
                <label
                  htmlFor="message"
                  className="absolute left-0 -top-3.5 text-white/30 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#C5A059]"
                >
                  Your Message
                </label>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-5 bg-[#C5A059] text-black font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-white transition-all duration-500"
              >
                Submit Inquiry
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
