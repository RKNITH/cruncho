import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { useInView } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '../data/products';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setActive(p => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive(p => (p + 1) % testimonials.length);

  return (
    <section className="py-24 relative overflow-hidden bg-[#0D0D0D]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_100%,rgba(255,107,0,0.08),transparent)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF6B00]/40 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-body text-[#FF6B00] text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">Fan Love</span>
          <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wider">
            THE VERDICT IS
            <span className="text-[#FF6B00]"> IN</span>
          </h2>
        </motion.div>

        {/* Main testimonial */}
        <div className="relative min-h-[280px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="w-full bg-[#1A1A1A] border border-white/5 rounded-3xl p-8 sm:p-12 relative"
            >
              {/* Quote mark */}
              <div className="absolute top-6 right-8 font-display text-8xl text-[#FF6B00]/10 leading-none select-none">"</div>

              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[active].stars)].map((_, i) => (
                  <Star key={i} size={18} fill="#FFD93D" color="#FFD93D" />
                ))}
              </div>

              <p className="font-body text-white text-lg sm:text-xl leading-relaxed mb-8 relative z-10">
                "{testimonials[active].text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#2A2A2A] rounded-full flex items-center justify-center text-2xl border border-white/10">
                  {testimonials[active].avatar}
                </div>
                <div>
                  <div className="font-body font-bold text-white">{testimonials[active].name}</div>
                  <div className="font-body text-gray-500 text-sm">{testimonials[active].location}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-8">
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'bg-[#FF6B00] w-8' : 'bg-white/20 w-2'}`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-gray-400 hover:border-[#FF6B00]/50 hover:text-[#FF6B00] transition-all"
            >
              <ChevronLeft size={18} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-gray-400 hover:border-[#FF6B00]/50 hover:text-[#FF6B00] transition-all"
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
