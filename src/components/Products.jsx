import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { products } from '../data/products';

function ProductCard({ product, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card-hover relative bg-[#1A1A1A] border border-white/5 rounded-2xl overflow-hidden group cursor-pointer"
    >
      {/* Badge */}
      <div
        className="absolute top-4 left-4 z-10 text-xs font-display tracking-widest px-3 py-1 rounded-full text-white"
        style={{ backgroundColor: product.color }}
      >
        {product.badge}
      </div>

      {/* Card top / visual */}
      <div
        className="relative h-44 flex items-center justify-center overflow-hidden"
        style={{ background: `radial-gradient(circle at 50% 50%, ${product.color}15, transparent 70%)` }}
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `radial-gradient(circle at 50% 50%, ${product.color}25, transparent 70%)` }}
        />
        <motion.div
          whileHover={{ scale: 1.15, rotate: 8 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="text-7xl filter"
          style={{ filter: `drop-shadow(0 0 20px ${product.color}80)` }}
        >
          {product.emoji}
        </motion.div>
      </div>

      {/* Card body */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-body font-bold text-white text-lg leading-tight">{product.name}</h3>
            <span className="font-body text-xs tracking-widest uppercase" style={{ color: product.color }}>
              {product.flavor}
            </span>
          </div>
          <div className="text-right">
            <div className="font-display text-2xl text-white">${product.price}</div>
            <div className="flex justify-end gap-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={10} fill="#FFD93D" color="#FFD93D" />
              ))}
            </div>
          </div>
        </div>

        <p className="font-body text-gray-500 text-sm leading-relaxed mb-5">{product.description}</p>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-body font-semibold text-sm tracking-wide text-white transition-all duration-300"
          style={{ background: `linear-gradient(135deg, ${product.color}, ${product.color}99)`, boxShadow: `0 4px 20px ${product.color}40` }}
        >
          <ShoppingCart size={15} />
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="products" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D] via-[#0f0800] to-[#0D0D0D]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF6B00]/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-body text-[#FF6B00] text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">The Lineup</span>
          <h2 className="font-display text-6xl sm:text-7xl text-white tracking-wider leading-none mb-4">
            PICK YOUR
            <span className="text-[#FF6B00]"> POISON</span>
          </h2>
          <p className="font-body text-gray-400 text-lg max-w-xl mx-auto">
            Six bold flavors engineered to destroy your self-control. You've been warned.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,107,0,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="border border-[#FF6B00]/50 hover:border-[#FF6B00] text-[#FF6B00] px-8 py-3 rounded-full font-body font-semibold text-sm tracking-wide transition-all"
          >
            View All Flavors →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
