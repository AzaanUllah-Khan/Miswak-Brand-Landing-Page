import React from 'react';
import { motion } from 'framer-motion';
import { Sun, ShieldCheck, Droplets, BatteryCharging, Zap, Smile } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    { icon: <Sun />, title: "Sunnah Tradition", desc: "Reviving a blessed habit with modern convenience." },
    { icon: <ShieldCheck />, title: "Natural Antibacterial", desc: "Clinically proven to fight plaque and bacteria." },
    { icon: <Droplets />, title: "Moisture Locked", desc: "Vacuum sealed to ensure perfect freshness." },
    { icon: <Zap />, title: "Instant Whitening", desc: "Natural silica helps remove stains gently." },
    { icon: <BatteryCharging />, title: "Long Lasting", desc: "Keep it fresh for up to 60 days with proper care." },
    { icon: <Smile />, title: "Enamel Safe", desc: "Soft bristles that are gentle on your gums." },
  ];

  return (
    <section id="benefits" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-600 font-bold tracking-widest text-xs uppercase bg-brand-50 dark:bg-brand-900/20 px-3 py-1 rounded-full"
          >
            Why Sunnah Smile?
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-serif font-bold mt-6 text-slate-900 dark:text-white leading-tight"
          >
            Nature's ultimate toothbrush,<br />perfected.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 shadow-lg shadow-gray-200/50 dark:shadow-none transition-all duration-300 group cursor-default"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-900/20 text-brand-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                {React.cloneElement(feature.icon as React.ReactElement, { size: 28 })}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-600 transition-colors">{feature.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;