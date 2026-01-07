import { Building2, TrendingUp, Hammer, HandshakeIcon } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Buy Properties",
    description: "Access exclusive listings and prime real estate opportunities across Africa's fastest-growing markets.",
  },
  {
    icon: TrendingUp,
    title: "Sell Properties",
    description: "Maximize your property's value with our expert market analysis and extensive buyer network.",
  },
  {
    icon: Hammer,
    title: "Build & Develop",
    description: "From concept to completion, we deliver exceptional development projects tailored to market demands.",
  },
  {
    icon: HandshakeIcon,
    title: "Investment Advisory",
    description: "Strategic guidance to help you make informed decisions and build a profitable real estate portfolio.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-charcoal-light">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 md:mb-20">
          <p className="font-body text-sm text-gold tracking-widest uppercase mb-4">What We Do</p>
          <h2 className="font-display text-3xl md:text-5xl font-medium mb-6">
            Comprehensive Real Estate Solutions
          </h2>
          <p className="font-body text-cream-muted">
            From acquisition to investment advisory, we provide end-to-end services designed to maximize your real estate success in Africa.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 md:p-10 border border-border hover:border-gold transition-all duration-500 bg-background/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <service.icon className="w-10 h-10 text-gold mb-6" strokeWidth={1.5} />
              <h3 className="font-display text-xl md:text-2xl font-medium mb-4 group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="font-body text-cream-muted leading-relaxed">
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
