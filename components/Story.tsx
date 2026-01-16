import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight } from 'lucide-react';

const Story: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-nature-dark/50 border-y border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Text Content - Right on Mobile, Left on Desktop */}
          <div className="lg:w-1/2 order-2 lg:order-1 space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-6">
                Rooted in Tradition, <br />
                Harvested with Care.
              </h2>
              <div className="w-20 h-1 bg-brand-500 rounded-full"></div>
            </div>
            
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Sunnah Smile began with a simple mission: to make the Sunnah of Miswak accessible, hygienic, and desirable for the modern lifestyle. 
              We travel to the arid regions where the Salvadora Persica grows to hand-select the finest roots.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
               {['Sourced from Madinah', 'Chemical Free', 'Hand-Selected', 'Biodegradable'].map((item, i) => (
                 <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                   <div className="w-5 h-5 rounded-full bg-brand-100 dark:bg-brand-900 text-brand-600 flex items-center justify-center flex-shrink-0">
                     <Check size={12} strokeWidth={3} />
                   </div>
                   <span className="font-medium text-slate-700 dark:text-slate-200">{item}</span>
                 </div>
               ))}
            </div>

            <button className="group mt-4 inline-flex items-center gap-2 text-brand-600 font-bold hover:text-brand-700 transition-colors">
              Read our full story
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

          {/* Image Content - Arch Shape */}
          <div className="lg:w-1/2 order-1 lg:order-2 w-full">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="relative"
             >
                <div className="aspect-[3/4] md:aspect-[4/3] lg:aspect-[3/4] bg-gray-200 dark:bg-gray-800 rounded-t-full rounded-b-[2rem] overflow-hidden shadow-2xl">
                   <img 
                      src="https://i.pinimg.com/736x/93/8e/34/938e34e18ac3439cdba5fb18d5595051.jpg" 
                      alt="Miswak in nature" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                   />
                </div>
                
                {/* Decorative floating card */}
                <div className="absolute -bottom-6 -left-6 bg-brand-600 text-white p-6 rounded-3xl shadow-xl max-w-xs hidden md:block">
                   <p className="font-serif italic text-lg leading-snug">
                       "A purification for the mouth and a means of pleasing the Lord."
                   </p>
                </div>
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Story;