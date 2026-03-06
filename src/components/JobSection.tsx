import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Briefcase, Clock, ChevronDown } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type Job = {
  id: number;
  title: string;
  type: string;
  location: string;
  department: string;
  description: string;
  requirements: string[];
};

export default function JobsSection({ jobs }: { jobs: Job[] }) {
  const [expandedJob, setExpandedJob] = useState<number | null>(null);

  const toggleJob = (id: number) => {
    setExpandedJob((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl font-semibold text-gray-900">
            Open Positions
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            Explore current opportunities and find your place in our growing
            team.
          </p>
        </motion.div>

        {/* Job List */}
        <div className="space-y-6">
          {jobs.map((job, index) => {
            const isOpen = expandedJob === job.id;

            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card
                  className={`border border-gray-200 hover:shadow-lg transition-all duration-300 bg-slate-50`}
                >
                  <CardContent className="p-8">
                    {/* Job header */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                      {/* Left */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">
                              {job.title}
                            </h3>

                            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-600">
                              <div className="flex items-center gap-1.5">
                                <MapPin size={16} className="text-[#B8860B]" />
                                {job.location}
                              </div>

                              <div className="flex items-center gap-1.5">
                                <Briefcase
                                  size={16}
                                  className="text-[#B8860B]"
                                />
                                {job.department}
                              </div>

                              <div className="flex items-center gap-1.5">
                                <Clock size={16} className="text-[#B8860B]" />
                                Posted 2 days ago
                              </div>
                            </div>
                          </div>

                          <Badge className="bg-gray-100 text-gray-900 border-0">
                            {job.type}
                          </Badge>
                        </div>

                        <p className="text-gray-600 mt-4 leading-relaxed">
                          {job.description}
                        </p>
                      </div>

                      {/* Right CTA */}
                      <div className="flex flex-col items-start lg:items-end gap-3">
                        <Button className="bg-[#B8860B] hover:bg-[#9A7109] text-white min-w-[140px]">
                          Apply Now
                        </Button>

                        <button
                          onClick={() => toggleJob(job.id)}
                          className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#B8860B] transition"
                        >
                          {isOpen ? 'Hide requirements' : 'View requirements'}

                          <ChevronDown
                            size={16}
                            className={`transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Expandable section */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-gray-200 mt-6 pt-6">
                            <h4 className="font-semibold text-gray-900 mb-4">
                              Requirements
                            </h4>

                            <ul className="space-y-2">
                              {job.requirements.map((req, i) => (
                                <li
                                  key={i}
                                  className="flex gap-3 text-gray-600"
                                >
                                  <span className="text-[#B8860B]">•</span>
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
