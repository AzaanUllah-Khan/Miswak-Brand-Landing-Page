import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, MousePointerClick, RefreshCw, Eraser } from 'lucide-react';

const steps = [
  {
    icon: <Scissors className="w-6 h-6" />,
    title: "Peel",
    description: "Peel about 1cm of the outer skin from the tip of the Miswak to reveal the inner bristles."
  },
  {
    icon: <MousePointerClick className="w-6 h-6" />,
    title: "Chew",
    description: "Gently chew on the exposed tip until it becomes soft and forms a brush-like texture."
  },
  {
    icon: <Eraser className="w-6 h-6" />,
    title: "Brush",
    description: "Brush your teeth horizontally. No water or toothpaste is needed, the sap acts as a cleaner."
  },
  {
    icon: <RefreshCw className="w-6 h-6" />,
    title: "Trim",
    description: "When the bristles lose their flavor or become worn, cut off the tip and repeat the process."
  }
];

const HowToUse: React.FC = () => {
  return (
    <section className="py-24 bg-brand-50/50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-medium tracking-wider text-sm uppercase">Quick Guide</span>
          <h2 className="text-4xl font-serif font-bold mt-2 text-slate-900 dark:text-white">How to use your Miswak</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-6 bg-white dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-12 h-12 mx-auto bg-brand-100 dark:bg-brand-900 text-brand-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <div className="absolute top-4 right-4 text-4xl font-serif font-bold text-gray-100 dark:text-white/5 -z-10 select-none">
                0{index + 1}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToUse;