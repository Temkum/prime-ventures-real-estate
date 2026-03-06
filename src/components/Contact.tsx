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
    <section id="contact" className="py-24 md:py-40 bg-white text-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Information Column */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-sans text-sm text-gold tracking-[0.4em] uppercase mb-8 font-medium"
            >
              Contact
            </motion.p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-10">
              Let's Discuss Your <br />
              <span className="italic font-light">Portfolio Goals</span>
            </h2>
            <p className="font-sans text-gray-600 mb-16 leading-relaxed max-w-sm text-lg">
              Ready to invest in Africa's real estate market? Our team provides
              personalized guidance for exclusive acquisitions.
            </p>

            <div className="space-y-12">
              {[
                {
                  icon: MapPin,
                  label: 'Location',
                  val: 'Great Soppo, Buea, CM',
                },
                { icon: Phone, label: 'Direct', val: '+237 6XX XXX XXX' },
                {
                  icon: Mail,
                  label: 'Inquiries',
                  val: 'info@primeventuresholdingsltd.com',
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 group">
                  <div className="p-3 bg-gray-100 border border-gray-200 group-hover:border-gold/50 transition-colors rounded-lg">
                    <item.icon className="w-5 h-5 text-gold" strokeWidth={1} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-widest text-gray-500 mb-1">
                      {item.label}
                    </p>
                    <p className="font-serif text-lg text-gray-900">
                      {item.val}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inquiry Form Column */}
          <div className="lg:col-span-7 bg-gray-50 p-8 md:p-16 border border-gray-200 rounded-lg shadow-sm">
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
                    className="w-full bg-white border-b border-gray-300 py-3 font-sans text-sm focus:outline-none focus:border-gold transition-colors peer placeholder-transparent"
                    placeholder="Name"
                    id="name"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-0 -top-3.5 text-gray-500 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-gold"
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
                    className="w-full bg-white border-b border-gray-300 py-3 font-sans text-sm focus:outline-none focus:border-gold transition-colors peer placeholder-transparent"
                    placeholder="Email"
                    id="email"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-0 -top-3.5 text-gray-500 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-gold"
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
                  className="w-full bg-white border-b border-gray-300 py-3 font-sans text-sm focus:outline-none focus:border-gold transition-colors peer placeholder-transparent resize-none"
                  placeholder="Message"
                  id="message"
                />
                <label
                  htmlFor="message"
                  className="absolute left-0 -top-3.5 text-gray-500 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-gold"
                >
                  Your Message
                </label>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-5 bg-gold text-white font-bold text-sm uppercase tracking-[0.15em] hover:bg-amber-500 transition-all duration-500 rounded-lg shadow-sm"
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
