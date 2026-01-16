import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';

const Newsletter: React.FC = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[3rem] bg-brand-900 px-6 py-20 md:px-16 text-center md:text-left">
          
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-brand-800 rounded-full opacity-50 blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-brand-500 rounded-full opacity-20 blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:max-w-lg space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-800/50 border border-brand-700 text-xs font-medium text-brand-200">
                <Mail className="w-3 h-3" />
                <span>Weekly Wisdom</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white">
                Join the Sunnah Lifestyle
              </h2>
              <p className="text-brand-100 text-lg">
                Get exclusive offers, oral hygiene tips, and reminders of the Sunnah delivered straight to your inbox.
              </p>
            </div>

            <div className="w-full md:w-auto flex-1 max-w-md">
              <div className="bg-white/10 backdrop-blur-sm p-2 rounded-2xl border border-white/20 flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 bg-transparent border-none text-white placeholder-brand-200/50 px-4 py-3 focus:outline-none"
                />
                <button className="px-6 py-3 bg-white text-brand-900 rounded-xl font-bold hover:bg-brand-50 transition-colors flex items-center justify-center gap-2">
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-4 text-xs text-brand-300 text-center md:text-left">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;