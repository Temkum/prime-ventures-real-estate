import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesPageData, serviceVideo } from '@/data/services';
import { ArrowRight } from 'lucide-react';

// Replace with your actual hosted video path
const HERO_VIDEO_URL = serviceVideo;

const ServicesComponent = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A]">
      {/* Hero Section with Cinematic Video */}
      <section className="relative h-[70vh] md:h-[85vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Video Layer */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover grayscale-[30%] brightness-[0.7]"
          >
            <source src={HERO_VIDEO_URL} type="video/mp4" />
            {/* Fallback Image if video fails */}
            <img
              src="/assets/hero-fallback.jpg"
              className="w-full h-full object-cover"
              alt="Luxury Real Estate"
              loading="lazy"
            />
          </video>
          {/* Architectural Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-[#FAFAFA]" />
        </div>

        <div className="container mx-auto max-w-6xl relative z-10 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-center"
          >
            <span className="text-[#B8860B] uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">
              Our Expertise
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif font-light leading-[1.1] tracking-tight text-white mb-8">
              Real Estate
              <br />
              <span className="italic font-light">Mastery</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light font-sans tracking-wide">
              Acquisition, development, and advisory curated for discerning
              clients across Africa's most dynamic markets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid - Refined Luxury Styling */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {servicesPageData.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="group"
              >
                <div className="bg-white border border-[#1A1A1A]/5 p-10 md:p-14 hover:shadow-[0_40px_80px_rgba(0,0,0,0.03)] transition-all duration-700 relative overflow-hidden">
                  {/* Subtle Background Icon Accent */}
                  <service.icon className="absolute -right-8 -bottom-8 w-40 h-40 text-[#1A1A1A]/[0.02] group-hover:text-[#B8860B]/[0.04] transition-colors duration-700" />

                  <div className="flex flex-col gap-8 relative z-10">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 flex items-center justify-center border border-[#1A1A1A]/10 group-hover:border-[#B8860B] transition-colors duration-500">
                        <service.icon
                          className="w-6 h-6 text-[#1A1A1A]/40 group-hover:text-[#B8860B] transition-colors"
                          strokeWidth={1}
                        />
                      </div>
                      <h3 className="font-serif text-3xl md:text-4xl font-light text-[#1A1A1A] group-hover:text-[#B8860B] transition-colors">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-[#1A1A1A]/50 leading-relaxed text-base md:text-lg font-light max-w-md">
                      {service.description}
                    </p>

                    <div className="space-y-4">
                      <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]/30">
                        Core Capabilities
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                        {service.features.map((feature, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-3 text-[#1A1A1A]/60 text-xs font-medium tracking-tight"
                          >
                            <div className="w-1 h-1 bg-[#B8860B] rounded-full" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link to={service.href} className="pt-4">
                      <Button
                        variant="link"
                        className="p-0 h-auto text-[10px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A] hover:text-[#B8860B] transition-all group/link"
                      >
                        Explore Asset Sector
                        <ArrowRight
                          size={14}
                          className="ml-3 group-hover/link:translate-x-2 transition-transform"
                        />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Minimalist Editorial */}
      <section className="py-40 px-6 bg-white border-t border-[#1A1A1A]/5">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-[#B8860B] text-[10px] font-bold tracking-[0.4em] uppercase mb-8 block">
              Engagement
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-light text-[#1A1A1A] mb-10 leading-tight">
              Begin Your <br />
              <span className="italic font-light text-[#B8860B]">
                Private Journey
              </span>
            </h2>
            <Link to="/contact">
              <Button className="bg-[#1A1A1A] text-white hover:bg-[#B8860B] px-12 py-8 text-[10px] font-bold uppercase tracking-[0.2em] rounded-none shadow-2xl transition-all">
                Request Consultation
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesComponent;
