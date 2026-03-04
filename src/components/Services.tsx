import { Building2, TrendingUp, Hammer, Handshake } from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'Buy Properties',
    description:
      "Access exclusive listings and prime real estate opportunities across Cameroon and Africa's fastest-growing markets.",
  },
  {
    icon: TrendingUp,
    title: 'Sell Properties',
    description:
      "Maximize your property's value with our expert market analysis and extensive buyer network.",
  },
  {
    icon: Hammer,
    title: 'Build & Develop',
    description:
      'From concept to completion, we deliver exceptional development projects tailored to market demands.',
  },
  {
    icon: Handshake,
    title: 'Investment Advisory',
    description:
      'Strategic guidance to help you make informed decisions and build a profitable real estate portfolio.',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-28 md:py-40 bg-neutral-950 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header - tighter, more confident hierarchy */}
        <div className="max-w-3xl mb-20 md:mb-28">
          <p className="text-gold text-xs md:text-sm font-medium tracking-[0.25em] uppercase mb-5">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
            End-to-End Real Estate Mastery
          </h2>
          <p className="mt-6 text-lg md:text-xl text-neutral-400 leading-relaxed">
            Acquisition, disposition, development and advisory curated for
            discerning clients across Cameroon and Africa's most dynamic
            markets.
          </p>
        </div>

        {/* Cards - cleaner, more spacious, subtle interaction */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="group relative pl-12 md:pl-16 pt-1 pb-10 border-l border-neutral-800 hover:border-gold transition-colors duration-400"
            >
              <div className="absolute left-0 top-1.5 -translate-x-1/2">
                <service.icon
                  className="w-9 h-9 md:w-10 md:h-10 text-gold/70 group-hover:text-gold transition-colors duration-400"
                  strokeWidth={1.25}
                />
              </div>

              <h3 className="text-2xl md:text-3xl font-light text-white group-hover:text-gold transition-colors duration-400 mb-5">
                {service.title}
              </h3>

              <p className="text-neutral-400 leading-relaxed text-base md:text-lg">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
