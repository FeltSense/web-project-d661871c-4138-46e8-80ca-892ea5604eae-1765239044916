'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const features = [
  'Unlimited access to all premium workouts',
  'Real-time heart rate and performance tracking',
  'AI-powered personalized training plans',
  'Monthly progress analytics and insights',
  'Priority customer support 24/7',
  'Early access to new features and programs',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Launch Your Fitness Journey
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Join the FitPulse revolution. Get early access to the most advanced fitness tracking platform at an exclusive pre-order price.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
        >
          <div className="flex items-baseline justify-center gap-2 mb-8">
            <span className="text-5xl font-bold text-slate-900">$29</span>
            <span className="text-slate-500 font-medium">One-time pre-order</span>
          </div>

          <div className="inline-block w-full mb-8">
            <div className="inline-flex items-center justify-center w-full bg-orange-50 rounded-lg py-2 px-4 mb-6">
              <span className="text-orange-600 font-semibold text-sm tracking-wide">MOST POPULAR</span>
            </div>
          </div>
          
          <ul className="space-y-4 mb-8">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Pre-Order Now - $29
          </button>

          <p className="text-center text-slate-500 text-sm mt-6">
            Lock in lifetime access. Price increases after launch.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
