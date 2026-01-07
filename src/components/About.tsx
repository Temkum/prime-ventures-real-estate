const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "$2B+", label: "Property Value Managed" },
  { value: "500+", label: "Successful Transactions" },
  { value: "50+", label: "Active Developments" },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-charcoal-light">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <div>
            <p className="font-body text-sm text-gold tracking-widest uppercase mb-4">About Us</p>
            <h2 className="font-display text-3xl md:text-5xl font-medium mb-8">
              Building Africa's Real Estate Future
            </h2>
            <div className="space-y-6 font-body text-cream-muted leading-relaxed">
              <p>
                Prime Ventures Holding is your trusted partner in navigating Africa's dynamic real estate landscape. With over 15 years of experience, we've established ourselves as leaders in property acquisition, development, and investment advisory.
              </p>
              <p>
                Our deep understanding of local markets, combined with international best practices, enables us to identify exceptional opportunities and deliver outstanding results for our clients.
              </p>
              <p>
                Whether you're looking to buy your dream home, sell a property, invest in development projects, or build a diversified real estate portfolio, our expert team is here to guide you every step of the way.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="p-6 md:p-8 border border-border bg-background/50"
              >
                <p className="font-display text-4xl md:text-5xl text-gold mb-2">
                  {stat.value}
                </p>
                <p className="font-body text-sm text-cream-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
