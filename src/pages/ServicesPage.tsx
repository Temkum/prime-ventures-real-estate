import {
  Building2,
  TrendingUp,
  Hammer,
  Handshake,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Building2,
    title: 'Property Acquisition',
    description:
      "Access exclusive listings and prime real estate opportunities across Cameroon and Africa's fastest-growing markets with our insider network.",
    features: [
      'Market Analysis',
      'Exclusive Listings',
      'Due Diligence Support',
      'Negotiation Assistance',
    ],
    cta: 'Browse Properties',
    href: '/properties',
  },
  {
    icon: TrendingUp,
    title: 'Property Sales',
    description:
      "Maximize your property's value with our expert market analysis, strategic marketing, and extensive international buyer network.",
    features: [
      'Valuation Services',
      'Marketing Strategy',
      'Buyer Matching',
      'Transaction Management',
    ],
    cta: 'List Your Property',
    href: '/contact',
  },
  {
    icon: Hammer,
    title: 'Development & Construction',
    description:
      'From concept to completion, we deliver exceptional development projects tailored to market demands and investor expectations.',
    features: [
      'Project Planning',
      'Construction Management',
      'Regulatory Compliance',
      'Quality Assurance',
    ],
    cta: 'Discuss Project',
    href: '/contact',
  },
  {
    icon: Handshake,
    title: 'Investment Advisory',
    description:
      'Strategic guidance to help you make informed decisions and build a profitable, diversified real estate portfolio.',
    features: [
      'Portfolio Strategy',
      'Risk Assessment',
      'Market Intelligence',
      'Performance Tracking',
    ],
    cta: 'Schedule Consultation',
    href: '/contact',
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-white">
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
            <p className="text-gold uppercase tracking-[0.25em] text-sm font-medium mb-6">
              Our Services
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-gray-900 mb-8">
              End-to-End Real Estate
              <br />
              <span className="italic">Mastery</span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              From acquisition to development, we provide comprehensive real
              estate solutions tailored for discerning clients across Cameroon
              and Africa's most dynamic markets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group"
              >
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 md:p-10 hover:border-gold/50 transition-all duration-500 hover:bg-white hover:shadow-lg">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-gold/10 border border-gold/20 rounded-lg group-hover:bg-gold/20 transition-colors">
                      <service.icon
                        className="w-6 h-6 text-gold"
                        strokeWidth={1.5}
                      />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-light text-gray-900 group-hover:text-gold transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 leading-relaxed text-base md:text-lg mb-8">
                    {service.description}
                  </p>

                  <div className="mb-8">
                    <h4 className="text-gray-800 font-medium mb-4">
                      Key Services:
                    </h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-3 text-gray-600 text-sm"
                        >
                          <div className="w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link to={service.href}>
                    <Button
                      variant="outline"
                      className="group/btn border-gold/30 text-gold hover:bg-gold hover:text-white hover:border-gold transition-all duration-300 shadow-sm"
                    >
                      {service.cta}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-light text-gray-900 mb-6">
              Ready to Start Your
              <br />
              <span className="italic">Real Estate Journey</span>
            </h2>
            <p className="text-gray-600 text-lg mb-10">
              Let's discuss how we can help you achieve your real estate goals.
            </p>
            <Link to="/contact">
              <Button className="bg-gold hover:bg-amber-500 text-white px-8 py-4 text-lg font-medium rounded-lg shadow-lg hover:shadow-xl">
                Get In Touch
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default ServicesPage;
