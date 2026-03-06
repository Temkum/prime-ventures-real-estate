import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { benefits, jobs } from '@/data/careers';
import JobsSection from './JobSection';

export default function CareersComponent() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Refined Spacing */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 bg-grid-gray-900/[0.02] -z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-gray-900 mb-6">
              Join Our
              <span className="block italic font-serif mt-2">Growing Team</span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-8">
              Be part of Africa's premier real estate investment firm. We're
              looking for passionate, driven individuals ready to shape the
              future of property investment across the continent.
            </p>
            <div className="flex justify-center gap-4">
              <Badge
                variant="outline"
                className="px-4 py-2 text-sm text-destructive"
              >
                5+ Open Positions
              </Badge>
              <Badge
                variant="outline"
                className="px-4 py-2 text-sm text-destructive"
              >
                On-site
              </Badge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section - Improved Card Design */}
      <section className="py-5 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-[#B8860B]/10 text-[#B8860B] hover:bg-[#B8860B]/20 border-0">
              Why Join Us
            </Badge>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
              More Than Just a Job
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We're more than just a real estate company – we're building
              careers and shaping Africa's property landscape.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <Card className="h-full border-0 bg-white shadow-sm hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-8 text-center">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-[#B8860B]/5 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300" />
                      <benefit.icon
                        className="relative w-14 h-14 text-[#f6e4b8] mx-auto group-hover:scale-110 transition-transform duration-300"
                        strokeWidth={1}
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#B8860B] transition-colors duration-300">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions - Enhanced Job Cards */}
      <JobsSection jobs={jobs} />

      {/* CTA Section - Enhanced with better spacing */}
      <section className="relative py-24 text-gray-900 overflow-hidden">
        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-6">
              Ready to Join Our Team?
            </h2>
            <p className="text-gray-600 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Don't see a position that matches your skills? Send us your resume
              anyway. We're always interested in meeting talented individuals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="outline"
                className="group border-2 border-white text-white hover:bg-white hover:text-[#B8860B] px-8 py-6 text-lg transition-all duration-300"
              >
                <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                Send Resume
              </Button>
              <Button
                size="lg"
                className="bg-white text-[#B8860B] hover:bg-gray-100 px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Learn More
              </Button>
            </div>

            <p className="text-gray-500 text-sm mt-8">
              We typically respond within 2-3 business days
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
