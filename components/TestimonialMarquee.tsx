import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  "Fresh & Authentic",
  "Beautiful Packaging",
  "Fast Shipping",
  "Sunnah Revived",
  "Premium Quality",
  "Love the Case",
  "Highly Recommended",
  "Great Customer Service"
];

const TestimonialMarquee: React.FC = () => {
  return (
    <div className="w-full bg-white dark:bg-white/5 border-y border-gray-100 dark:border-white/5 py-8 overflow-hidden relative z-10">
       {/* Gradients to fade edges */}
       <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-nature-light dark:from-nature-dark to-transparent z-10" />
       <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-nature-light dark:from-nature-dark to-transparent z-10" />

       <div className="flex">
         <motion.div
           className="flex gap-16 sm:gap-24 items-center whitespace-nowrap px-4"
           animate={{ x: "-50%" }}
           transition={{
             repeat: Infinity,
             ease: "linear",
             duration: 40,
           }}
         >
           {/* Duplicate array multiple times to ensure seamless loop on large screens */}
           {[...reviews, ...reviews, ...reviews, ...reviews].map((review, i) => (
             <div key={i} className="flex items-center gap-3 group select-none">
               <div className="flex gap-0.5">
                 {[1,2,3,4,5].map(s => (
                   <Star key={s} size={14} className="fill-brand-400 text-brand-400 group-hover:scale-110 transition-transform" />
                 ))}
               </div>
               <span className="font-serif italic font-medium text-slate-600 dark:text-slate-300 text-lg group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                 "{review}"
               </span>
             </div>
           ))}
         </motion.div>
       </div>
    </div>
  );
};

export default TestimonialMarquee;