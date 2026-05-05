import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const floatingChips = [
  { emoji: '🥨', top: '12%', left: '8%', delay: 0, size: '4rem' },
  { emoji: '🍟', top: '20%', right: '6%', delay: 0.8, size: '3.5rem' },
  { emoji: '🌽', top: '60%', left: '4%', delay: 1.5, size: '3rem' },
  { emoji: '🔥', top: '75%', right: '8%', delay: 0.4, size: '2.8rem' },
  { emoji: '⭐', top: '40%', right: '3%', delay: 1.2, size: '2.2rem' },
  { emoji: '🌶️', top: '85%', left: '12%', delay: 0.6, size: '2.5rem' },
];

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D0D0D] via-[#1a0a00] to-[#0D0D0D]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(255,107,0,0.15),transparent)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,107,0,0.05),transparent_70%)]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,107,0,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,107,0,1) 1px,transparent 1px)', backgroundSize: '80px 80px' }} />

      {/* Floating elements */}
      {floatingChips.map((chip, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none select-none"
          style={{ top: chip.top, left: chip.left, right: chip.right, fontSize: chip.size }}
          animate={{ y: [0, -20, 0], rotate: [0, i % 2 === 0 ? 8 : -8, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: chip.delay }}
        >
          {chip.emoji}
        </motion.div>
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div variants={staggerContainer} initial="initial" animate="animate" className="text-center lg:text-left">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-[#FF6B00]/15 border border-[#FF6B00]/30 rounded-full px-4 py-2 mb-6">
              <span className="text-sm">🔥</span>
              <span className="font-body text-[#FFD93D] text-xs font-semibold tracking-widest uppercase">India's Boldest Chip Brand</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="font-display text-[5rem] sm:text-[7rem] lg:text-[8rem] leading-none text-white tracking-wider mb-2">
              CRUNCH
            </motion.h1>
            <motion.h1 variants={fadeUp} className="font-display text-[5rem] sm:text-[7rem] lg:text-[8rem] leading-none tracking-wider mb-4"
              style={{ WebkitTextStroke: '2px #FF6B00', color: 'transparent' }}>
              HARDER.
            </motion.h1>

            <motion.p variants={fadeUp} className="font-accent text-[#FFD93D] text-xl sm:text-2xl mb-4 -rotate-1">
              Life's too short for boring chips.
            </motion.p>

            <motion.p variants={fadeUp} className="font-body text-gray-400 text-lg max-w-md mx-auto lg:mx-0 mb-10 leading-relaxed">
              Handcrafted in small batches with outrageously bold flavors. No fillers, no fakes — just the loudest crunch you've ever heard.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,107,0,0.5)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-3 bg-[#FF6B00] hover:bg-[#ff7a1a] text-white px-8 py-4 rounded-full font-body font-bold text-base tracking-wide transition-colors"
              >
                Order Now
                <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                  <ArrowRight size={18} />
                </motion.span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-3 border border-white/20 hover:border-[#FF6B00]/60 text-white px-8 py-4 rounded-full font-body font-semibold text-base tracking-wide transition-all hover:bg-[#FF6B00]/10"
              >
                <Play size={16} className="text-[#FF6B00]" fill="#FF6B00" />
                Explore Flavors
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} className="flex gap-8 justify-center lg:justify-start mt-12 pt-8 border-t border-white/10">
              {[['50K+', 'Happy Customers'], ['12', 'Bold Flavors'], ['24hr', 'Fresh Delivery']].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-2xl sm:text-3xl text-[#FF6B00]">{n}</div>
                  <div className="font-body text-xs text-gray-500 tracking-wide mt-1">{l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Chip visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
            className="relative flex items-center justify-center"
          >
            {/* Glow ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full border border-dashed border-[#FF6B00]/20"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full border border-[#FFD93D]/10"
            />

            {/* Center glow */}
            <div className="absolute w-40 h-40 bg-[#FF6B00]/20 rounded-full blur-3xl" />

            {/* Main chip display */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative text-center"
            >
              <div className="text-[8rem] sm:text-[10rem] lg:text-[12rem] leading-none filter drop-shadow-[0_0_60px_rgba(255,107,0,0.6)]">
                🥨
              </div>
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-[#FF2D2D] text-white text-xs font-display tracking-widest px-3 py-1 rounded-full rotate-12"
              >
                CRISPY
              </motion.div>
            </motion.div>

            {/* Orbiting flavor badges */}
            {[
              { emoji: '🔥', label: 'BBQ', angle: 0 },
              { emoji: '🌶️', label: 'Spicy', angle: 120 },
              { emoji: '🧀', label: 'Cheddar', angle: 240 },
            ].map(({ emoji, label, angle }, i) => {
              const rad = (angle * Math.PI) / 180;
              const r = 160;
              const x = Math.cos(rad) * r;
              const y = Math.sin(rad) * r;
              return (
                <motion.div
                  key={label}
                  style={{ position: 'absolute', left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: 'translate(-50%,-50%)' }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.8 }}
                  className="bg-[#1A1A1A] border border-white/10 rounded-xl px-3 py-2 text-center shadow-xl hidden sm:block"
                >
                  <div className="text-2xl">{emoji}</div>
                  <div className="font-body text-xs text-gray-400 mt-0.5">{label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-xs text-gray-600 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#FF6B00] to-transparent" />
      </motion.div>
    </section>
  );
}
