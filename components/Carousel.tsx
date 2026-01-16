import React, { useRef } from 'react';
import { Product } from '../types';
import { motion } from 'framer-motion';
import { ChevronRight, Plus } from 'lucide-react';

interface CarouselProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

const Carousel: React.FC<CarouselProps> = ({ products, onAddToCart }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="products" className="py-24 bg-white dark:bg-nature-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-brand-600 font-medium tracking-wider text-sm uppercase">Shop Oravio</span>
            <h2 className="text-4xl font-serif font-bold mt-2 text-slate-900 dark:text-white">Explore our collection</h2>
          </div>
          <button className="hidden sm:flex items-center gap-2 text-sm font-medium hover:text-brand-600 transition-colors">
            View all products <ChevronRight size={16} />
          </button>
        </div>

        <div 
          ref={containerRef}
          className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory no-scrollbar"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="min-w-[280px] md:min-w-[320px] snap-center group"
            >
              <div className="relative aspect-[3/4] bg-gray-100 dark:bg-white/5 rounded-[2rem] overflow-hidden mb-6">
                 <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                 />
                 
                 {/* Hover Overlay */}
                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                 
                 {/* Quick Add Button */}
                 <button 
                    onClick={() => onAddToCart(product)}
                    className="absolute bottom-4 right-4 w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center shadow-lg translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-brand-500 hover:text-white"
                 >
                    <Plus size={24} />
                 </button>
                 
                 {/* Tags */}
                 <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/90 dark:bg-black/50 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-800 dark:text-white">
                            {tag}
                        </span>
                    ))}
                 </div>
              </div>
              
              <div className="text-center">
                 <h3 className="text-lg font-medium text-slate-900 dark:text-white group-hover:text-brand-600 transition-colors cursor-pointer">{product.name}</h3>
                 <p className="text-sm text-slate-500 mt-1">{product.category}</p>
                 <p className="text-lg font-serif font-bold text-slate-800 dark:text-slate-200 mt-2">${product.price.toFixed(2)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Carousel;