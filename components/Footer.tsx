import React from 'react';
import { Leaf, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 dark:bg-black/40 pt-20 pb-10 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-brand-600" />
                <span className="text-xl font-serif font-bold text-slate-800 dark:text-white">
                    Sunnah<span className="text-brand-600">Smile</span>
                </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
                Bringing the ancient wisdom of nature to your modern daily routine. Pure, simple, and effective.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-brand-600 transition-colors">Miswak Sticks</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Accessories</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Bundles</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Gift Sets</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-brand-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Wholesale</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-brand-600 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
             <h4 className="font-bold text-slate-900 dark:text-white mb-6">Stay Fresh</h4>
             <p className="text-sm text-slate-500 mb-4">Subscribe for tips and exclusive offers.</p>
             <div className="flex gap-2">
                 <input 
                    type="email" 
                    placeholder="Email address" 
                    className="flex-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                 />
                 <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                    Join
                 </button>
             </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-800 gap-4">
            <p className="text-xs text-slate-400">© 2024 SunnahSmile. All rights reserved.</p>
            <div className="flex gap-6">
                <a href="#" className="text-slate-400 hover:text-brand-600 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-slate-400 hover:text-brand-600 transition-colors"><Twitter size={20} /></a>
                <a href="#" className="text-slate-400 hover:text-brand-600 transition-colors"><Facebook size={20} /></a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
