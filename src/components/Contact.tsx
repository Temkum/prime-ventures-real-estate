import { MapPin, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert("Thank you for your inquiry. We'll be in touch shortly!");
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Info */}
          <div>
            <p className="font-body text-sm text-gold tracking-widest uppercase mb-4">
              Get In Touch
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-medium mb-8">
              Let's Discuss Your Real Estate Goals
            </h2>
            <p className="font-body text-cream-muted mb-12 leading-relaxed">
              Ready to invest in Africa's real estate market? Our team is here
              to provide personalized guidance and help you make informed
              decisions.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-gold shrink-0 mt-1" />
                <div>
                  <p className="font-display text-lg mb-1">Office Location</p>
                  <p className="font-body text-cream-muted">
                    Beside Tim Bookshop, Great Soppo, Buea
                    <br />
                    Southwest Region, Cameroon
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-gold shrink-0 mt-1" />
                <div>
                  <p className="font-display text-lg mb-1">Phone</p>
                  <p className="font-body text-cream-muted">+237 6XX XXX XXX</p>
                  <p className="font-body text-cream-muted">+237 6XX XXX XXX</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-gold shrink-0 mt-1" />
                <div>
                  <p className="font-display text-lg mb-1">Email</p>
                  <p className="font-body text-cream-muted">
                    info@primeventuresholdingsltd.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block font-body text-sm text-cream-muted mb-2"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 bg-charcoal-light border border-border text-foreground font-body focus:border-gold focus:outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block font-body text-sm text-cream-muted mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 bg-charcoal-light border border-border text-foreground font-body focus:border-gold focus:outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block font-body text-sm text-cream-muted mb-2"
              >
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-4 py-3 bg-charcoal-light border border-border text-foreground font-body focus:border-gold focus:outline-none transition-colors"
                placeholder="+237 6XX XXX XXX"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block font-body text-sm text-cream-muted mb-2"
              >
                Your Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-3 bg-charcoal-light border border-border text-foreground font-body focus:border-gold focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your real estate goals..."
              />
            </div>

            <button
              type="submit"
              className="w-full font-body text-sm font-medium px-8 py-4 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
