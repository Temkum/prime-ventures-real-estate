import { motion } from 'framer-motion';
import heroCityscape from '@/assets/hero-cityscape.jpg';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-charcoal">
      {/* Background with subtle zoom animation */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroCityscape}
          alt="Luxury Estate"
          className="h-full w-full object-cover opacity-60 animate-subtle-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 via-transparent to-charcoal" />
      </div>

      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl"
        >
          <span className="text-gold uppercase tracking-[0.4em] text-xs mb-4 block">
            Premium Real Estate Africa
          </span>
          <h1 className="font-display text-5xl md:text-6xl text-white leading-[1.1] mb-6">
            Your Gateway to Real Estate
            <br /> <span className="italic font-light">Success in Africa</span>
          </h1>

          <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
            We buy, sell, build, and help you invest wisely in Africa's most
            promising real estate opportunities. Partner with the trusted name
            in property investment.
          </p>

          <div className="flex items-center gap-8">
            <Link
              to="/properties"
              className="bg-gold text-black px-10 py-5 rounded-full font-body text-xs uppercase tracking-widest hover:bg-white transition-all duration-500"
            >
              View Collection
            </Link>
            <div className="hidden md:block h-[1px] w-24 bg-white/20" />
            <span className="hidden md:block text-white/50 text-xs uppercase tracking-widest">
              Scroll to explore
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
