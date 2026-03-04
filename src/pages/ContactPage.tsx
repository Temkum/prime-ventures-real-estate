import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Inquiry received. A representative will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Location',
      value: 'Great Soppo, Buea, Cameroon',
      description: 'Our main office and showroom',
    },
    {
      icon: Phone,
      label: 'Direct Line',
      value: '+237 6XX XXX XXX',
      description: 'Call us for immediate assistance',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@primeventuresholdingsltd.com',
      description: 'Send us your inquiries',
    },
    {
      icon: Clock,
      label: 'Business Hours',
      value: 'Mon-Fri: 8AM-6PM',
      description: 'Available for consultations',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-[#C5A059] text-xs md:text-sm font-medium tracking-[0.25em] uppercase mb-6">
              Get In Touch
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-white mb-8">
              Let's Discuss Your
              <br />
              <span className="italic">Portfolio Goals</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-3xl mx-auto">
              Ready to invest in Africa's real estate market? Our team provides
              personalized guidance for exclusive acquisitions and development
              opportunities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            {/* Contact Information */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl font-light text-white mb-8">
                  Visit Our Office
                </h2>
                <p className="text-white/60 text-lg leading-relaxed mb-12">
                  Located in the heart of Buea, beside Tim Bookshop, our office
                  serves as both a consultation space and a showcase for our
                  current development projects.
                </p>

                <div className="space-y-8">
                  {contactInfo.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.6 }}
                      className="flex items-start gap-6 group"
                    >
                      <div className="p-3 bg-white/5 border border-white/10 group-hover:border-[#C5A059]/50 transition-colors rounded-lg flex-shrink-0">
                        <item.icon
                          className="w-6 h-6 text-[#C5A059]"
                          strokeWidth={1.5}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">
                          {item.label}
                        </p>
                        <p className="font-serif text-lg text-white mb-1">
                          {item.value}
                        </p>
                        <p className="text-white/50 text-sm">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-white/[0.02] border border-white/5 rounded-lg p-8 md:p-12"
              >
                <div className="mb-8">
                  <h3 className="text-2xl md:text-3xl font-light text-white mb-4">
                    Send Us a Message
                  </h3>
                  <p className="text-white/60 leading-relaxed">
                    Fill out the form below and we'll get back to you within 24
                    hours.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-transparent border-b border-white/10 py-4 font-sans text-sm focus:outline-none focus:border-[#C5A059] transition-colors peer placeholder-transparent"
                        placeholder="Full Name"
                        id="name"
                      />
                      <label
                        htmlFor="name"
                        className="absolute left-0 -top-3.5 text-white/30 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#C5A059]"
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
                        className="w-full bg-transparent border-b border-white/10 py-4 font-sans text-sm focus:outline-none focus:border-[#C5A059] transition-colors peer placeholder-transparent"
                        placeholder="Email Address"
                        id="email"
                      />
                      <label
                        htmlFor="email"
                        className="absolute left-0 -top-3.5 text-white/30 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#C5A059]"
                      >
                        Email Address
                      </label>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative">
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full bg-transparent border-b border-white/10 py-4 font-sans text-sm focus:outline-none focus:border-[#C5A059] transition-colors peer placeholder-transparent"
                        placeholder="Phone Number"
                        id="phone"
                      />
                      <label
                        htmlFor="phone"
                        className="absolute left-0 -top-3.5 text-white/30 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#C5A059]"
                      >
                        Phone Number (Optional)
                      </label>
                    </div>

                    <div className="relative">
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full bg-black/5 border-b border-white/10 py-4 font-sans text-sm text-white focus:outline-none focus:border-[#C5A059] transition-colors peer placeholder-transparent appearance-none"
                        id="service"
                      >
                        <option value="" disabled>
                          Select Service
                        </option>
                        <option value="buy">Property Acquisition</option>
                        <option value="sell">Property Sales</option>
                        <option value="develop">
                          Development & Construction
                        </option>
                        <option value="invest">Investment Advisory</option>
                        <option value="other">Other</option>
                      </select>
                      <label
                        htmlFor="service"
                        className="absolute left-0 -top-3.5 text-white/30 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#C5A059]"
                      >
                        Service Interested In
                      </label>
                    </div>
                  </div>

                  <div className="relative">
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-white/10 py-4 font-sans text-sm focus:outline-none focus:border-[#C5A059] transition-colors peer placeholder-transparent resize-none"
                      placeholder="Tell us about your project or inquiry"
                      id="message"
                    />
                    <label
                      htmlFor="message"
                      className="absolute left-0 -top-3.5 text-white/30 text-xs uppercase tracking-widest transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#C5A059]"
                    >
                      Your Message
                    </label>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-5 bg-[#C5A059] text-black font-bold text-sm uppercase tracking-[0.15em] hover:bg-white transition-all duration-500 rounded-lg"
                  >
                    Send Message
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="bg-white/[0.02] border border-white/5 rounded-lg p-12 md:p-20">
              <h3 className="text-2xl md:text-3xl font-light text-white mb-4">
                Find Us in Buea
              </h3>
              <p className="text-white/60 text-lg mb-8">
                Located in Great Soppo, we're easily accessible from major
                routes.
              </p>
              <div className="w-full h-64 bg-white/5 rounded-lg flex items-center justify-center">
                <p className="text-white/40">Interactive Map Coming Soon</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default ContactPage;
