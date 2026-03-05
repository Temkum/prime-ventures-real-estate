import { motion } from 'framer-motion';
import { Award, Users, Target, Globe } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: 'XAF 2B+', label: 'Property Value Managed' },
  { value: '500+', label: 'Successful Transactions' },
  { value: '50+', label: 'Active Developments' },
];

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description:
      'We strive for the highest standards in everything we do, delivering exceptional results for our clients.',
  },
  {
    icon: Users,
    title: 'Partnership',
    description:
      'Building long-term relationships based on trust, transparency, and mutual success.',
  },
  {
    icon: Target,
    title: 'Innovation',
    description:
      'Embracing cutting-edge approaches while respecting traditional values and local expertise.',
  },
  {
    icon: Globe,
    title: 'Impact',
    description:
      'Contributing to economic development and community growth across Africa.',
  },
];

const AboutPage = () => {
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
              About Prime Ventures
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight tracking-tight text-gray-900 mb-8">
              Building Africa's
              <br />
              <span className="italic">Real Estate Future</span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              With over 15 years of experience, we've established ourselves as
              leaders in property acquisition, development, and investment
              advisory across Cameroon and Africa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl md:text-5xl font-light text-gray-900 leading-tight mb-6">
                    Our Story
                  </h2>
                  <div className="w-20 h-[1px] bg-gold/40 mb-8" />
                </div>

                <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                  <p>
                    Prime Ventures Holding was founded with a vision to
                    transform Africa's real estate landscape. What began as a
                    small brokerage in Buea has grown into a comprehensive real
                    estate solutions provider, serving clients across Cameroon
                    and the broader African continent.
                  </p>
                  <p>
                    Our journey has been guided by a commitment to excellence,
                    deep market knowledge, and an unwavering focus on client
                    success. We've weathered market cycles, navigated regulatory
                    changes, and consistently delivered value to our investors
                    and partners.
                  </p>
                  <p>
                    Today, we stand as a testament to what dedicated
                    entrepreneurship and strategic vision can achieve in
                    emerging markets. Our track record speaks for itself:
                    billions in property value managed, hundreds of successful
                    transactions, and ongoing developments that are shaping the
                    future of African cities.
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-2 gap-px bg-white border border-gray-200 shadow-lg rounded-lg overflow-hidden"
              >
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
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-light text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide our decisions and shape our
              relationships with clients and partners.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group text-center"
              >
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 hover:border-gold/50 transition-all duration-500 hover:bg-white hover:shadow-lg h-full">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/10 border border-gold/20 rounded-full mb-6 group-hover:bg-gold/20 transition-colors">
                    <value.icon
                      className="w-8 h-8 text-gold"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 mb-4 group-hover:text-gold transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-light text-gray-900 mb-8">
              Our Mission
            </h2>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto">
              To be the premier real estate partner in Africa, providing
              unparalleled expertise, integrity, and innovation to help our
              clients achieve their property and investment goals while
              contributing to sustainable economic development across the
              continent.
            </p>
            <Link to="/contact">
              <Button className="bg-gold hover:bg-amber-500 text-white px-8 py-4 text-lg font-medium rounded-lg shadow-lg hover:shadow-xl">
                Work With Us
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

export default AboutPage;
