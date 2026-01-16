import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Leaf } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-24 pt-32">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-brand-200/20 dark:bg-brand-900/10 rounded-full blur-[60px] md:blur-[100px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 z-10"
        >
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-white/5 border border-brand-100 dark:border-white/10 backdrop-blur-sm text-sm font-medium text-brand-700 dark:text-brand-400 shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span className="tracking-wide">Pure Sunnah. Modern Life.</span>
          </motion.div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
            Revive Your <br />
            <span className="relative inline-block">
              Natural Smile
              <motion.span 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-2 left-0 h-3 bg-brand-300/30 -z-10 skew-x-12"
              ></motion.span>
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg mx-auto lg:mx-0">
            Discover the ancient wisdom of Miswak, reimagined for the modern world. 
            Antibacterial, sustainable, and beautifully packaged.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4 w-full">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-full font-medium transition-colors shadow-lg shadow-brand-200 dark:shadow-none flex items-center gap-2"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,1)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full font-medium transition-all text-slate-700 dark:text-slate-200 hover:shadow-md"
            >
              View Collections
            </motion.button>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-sm font-medium text-slate-500 dark:text-slate-400 pt-6">
            <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-nature-dark bg-gray-200 overflow-hidden ring-2 ring-transparent hover:ring-brand-200 transition-all cursor-pointer hover:z-10 hover:scale-110">
                   <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                 </div>
               ))}
            </div>
            <p>Join 10,000+ happy customers</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[400px] sm:h-[500px] lg:h-[600px] w-full hidden md:block"
        >
          {/* Main Hero Image */}
          <motion.div 
            whileHover={{ rotate: 0, scale: 1.02 }}
            className="absolute right-0 top-0 w-full lg:w-[90%] h-full rounded-[40px] overflow-hidden shadow-2xl rotate-3 transition-all duration-500 ease-out group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
            <img 
              src="https://i.pinimg.com/736x/4e/2d/be/4e2dbe30dccd58ddba34b0066b01597f.jpg" 
              alt="Premium Miswak Stick" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            
            <div className="absolute bottom-8 left-8 z-20 text-white">
              <p className="text-sm font-medium tracking-wider uppercase text-brand-200 mb-2">Featured Product</p>
              <h3 className="text-2xl font-serif font-bold">Premium Olive Miswak</h3>
              <p className="text-white/80">$12.99</p>
            </div>
          </motion.div>

          {/* Floating Element 1 - Top Left */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute top-8 left-0 lg:-left-8 bg-white dark:bg-nature-dark p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-white/5 flex items-center gap-3 max-w-[200px] z-30"
          >
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-brand-600">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-white">100% Organic</p>
              <p className="text-xs text-slate-500">Nature's toothbrush</p>
            </div>
          </motion.div>

           {/* Floating Element 2 - Bottom Right */}
           <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-12 -right-4 bg-white dark:bg-nature-dark p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-white/5 flex items-center gap-3 z-30"
          >
            <div className="flex -space-x-2">
               {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full bg-brand-100 border border-white" />)}
            </div>
            <p className="text-xs font-bold text-slate-800 dark:text-white">Trusted by Many</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;