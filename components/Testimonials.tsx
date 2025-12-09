'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Marathon Runner',
    quote: 'FitPulse transformed how I track my training. The real-time metrics helped me shave 8 minutes off my marathon time.',
    avatar: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
  },
  {
    name: 'Marcus Chen',
    role: 'Strength Coach',
    quote: 'My clients love the personalized workout plans. FitPulse makes it so easy to monitor progress and adjust routines on the fly.',
    avatar: 'https://i.pravatar.cc/150?img=2',
    rating: 5,
  },
  {
    name: 'Emma Rodriguez',
    role: 'CrossFit Athlete',
    quote: 'The community features are incredible. I\'ve connected with fitness enthusiasts worldwide and found my best training partners through FitPulse.',
    avatar: 'https://i.pravatar.cc/150?img=3',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Loved by Athletes Worldwide
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Join thousands of fitness enthusiasts who trust FitPulse to elevate their training and crush their goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-orange-600 text-lg">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-slate-700 text-base leading-relaxed mb-8">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold text-slate-900 text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-slate-500 text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
