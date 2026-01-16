import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How long does one Miswak stick last?",
    answer: "With daily use, one stick typically lasts 2-3 weeks. We recommend trimming the tip every 2-3 days to maintain hygiene and freshness."
  },
  {
    question: "Do I need to wash it before use?",
    answer: "Yes, it is recommended to wash the tip briefly with water before peeling it for the first time. After each use, rinse the bristles to keep them clean."
  },
  {
    question: "Is it safe for children?",
    answer: "Miswak is generally safe for children, but adult supervision is recommended for younger kids to ensure they don't swallow pieces. The natural taste is mild."
  },
  {
    question: "How should I store my Miswak?",
    answer: "To prevent it from drying out, store it in the provided breathable case or a holder. Avoid leaving it in direct sunlight or very dry environments."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white dark:bg-nature-dark border-y border-gray-100 dark:border-white/5">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden bg-white dark:bg-white/5"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-medium text-lg text-slate-900 dark:text-white">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-slate-600 dark:text-slate-400 leading-relaxed border-t border-gray-100 dark:border-white/5 mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;