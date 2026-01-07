import { ArrowDown } from "lucide-react";
import heroCityscape from "@/assets/hero-cityscape.jpg";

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
            Your Gateway to{" "}
            <span className="text-gold">Real Estate Success</span> in Africa
          </h1>
          
          <p className="font-body text-lg md:text-xl text-cream-muted max-w-2xl mb-10 opacity-0 animate-text-reveal animation-delay-200">
            We buy, sell, build, and help you invest wisely in Africa's most promising real estate opportunities. Partner with the trusted name in property investment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-slide-up animation-delay-400">
            <a
              href="#services"
              className="font-body text-sm font-medium px-8 py-4 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300 text-center"
            >
              Explore Our Services
            </a>
            <a
              href="#contact"
              className="font-body text-sm font-medium px-8 py-4 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-300 text-center"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-end gap-6 opacity-0 animate-fade-in animation-delay-500">
          <p className="font-body text-xs text-cream-muted tracking-widest uppercase">Quick Links</p>
          <div className="flex flex-col gap-3 items-end">
            <a href="#services" className="font-body text-sm text-cream-muted hover:text-gold transition-colors">
              Our Services
            </a>
            <a href="#properties" className="font-body text-sm text-cream-muted hover:text-gold transition-colors">
              Featured Properties
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in animation-delay-500">
        <span className="font-body text-xs text-cream-muted tracking-widest uppercase">Scroll Down</span>
        <ArrowDown size={20} className="text-cream-muted animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
