'use client';

import { motion } from 'framer-motion';
import { Dumbbell, Heart, Users, Zap } from 'lucide-react';

const services = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'Build lean muscle with science-backed programming. Progressive overload meets personalized form coaching.',
  },
  {
    icon: Heart,
    title: 'Cardio Optimization',
    description: 'Boost endurance and stamina. HIIT, steady-state, and recovery protocols designed for your fitness level.',
  },
  {
    icon: Users,
    title: 'Group Classes',
    description: 'Train with community. High-energy sessions that motivate, challenge, and transform your body.',
  },
  {
    icon: Zap,
    title: 'Performance Analytics',
    description: 'Track every metric that matters. Real-time feedback on form, power output, and progress.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Train Smarter, Not Harder
          </h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Everything you need to crush your fitness goals. Precision training, real results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="bg-orange-50 rounded-xl w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-orange-100 transition-all duration-300">
                <service.icon className="w-7 h-7 text-orange-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-500 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}