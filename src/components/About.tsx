import { motion } from 'framer-motion';

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: 'XAF 2B+', label: 'Property Value Managed' },
  { value: '500+', label: 'Successful Transactions' },
  { value: '50+', label: 'Active Developments' },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-40 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Narrative Content */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-sans text-sm text-gold tracking-[0.4em] uppercase mb-8 font-medium"
            >
              About Us
            </motion.p>
            <h2 className="font-serif text-4xl md:text-6xl text-gray-900 leading-tight mb-10">
              Building Africa's <br />
              <span className="italic">Real Estate Future</span>
            </h2>
            <div className="w-20 h-[1px] bg-gold/40 mb-10" />

            <div className="space-y-8 font-sans text-gray-700 leading-relaxed text-lg">
              <p>
                Prime Ventures Holding is your trusted partner in navigating
                Africa's dynamic real estate landscape. With over 15 years of
                experience, we've established ourselves as leaders in property
                acquisition, development, and investment advisory.
              </p>
              <p>
                Our deep understanding of local markets, combined with
                international best practices, enables us to identify exceptional
                opportunities and deliver outstanding results for our clients.
              </p>
              <p>
                Whether you're looking to buy your dream home, sell a property,
                invest in development projects, or build a diversified real
                estate portfolio, our expert team is here to guide you every
                step of the way.
              </p>
            </div>
          </div>

          {/* Editorial Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-px bg-white border border-gray-200 shadow-lg">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 md:p-12 hover:bg-gray-50 transition-colors duration-500"
              >
                <p className="font-serif text-3xl md:text-4xl text-gold mb-3">
                  {stat.value}
                </p>
                <p className="font-sans text-sm uppercase tracking-widest text-gray-500">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
