import { ArrowDown } from 'lucide-react';
import heroCityscape from '@/assets/hero-cityscape.jpg';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroCityscape}
          alt="African cityscape at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-24">
        <div className="max-w-4xl">
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-medium leading-tight mb-6 opacity-0 animate-text-reveal">
            Your Gateway to <span className="s">Real Estate Success</span> in
            Africa
          </h1>

          <p className="font-body text-lg md:text-xl text-cream-muted max-w-2xl mb-10 opacity-0 animate-text-reveal animation-delay-200">
            We buy, sell, build, and help you invest wisely in Africa's most
            promising real estate opportunities. Partner with the trusted name
            in property investment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-slide-up animation-delay-400">
            <Link
              to="#services"
              className="font-body text-sm font-medium px-8 py-4 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300 text-center"
            >
              Explore Our Services
            </Link>
            <Link
              to="#contact"
              className="font-body text-sm font-medium px-8 py-4 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-300 text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in animation-delay-500">
        <span className="font-body text-xs text-cream-muted tracking-widest uppercase">
          Scroll Down
        </span>
        <ArrowDown size={20} className="text-cream-muted animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
