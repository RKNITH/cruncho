import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Shield, Truck, Award } from 'lucide-react';
import { features } from '../data/products';

const iconMap = { Zap, Shield, Truck, Award };

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0D0D0D]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(255,107,0,0.05),transparent)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF6B00]/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="font-body text-[#FF6B00] text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">Why CrunchCo</span>
            <h2 className="font-display text-5xl sm:text-6xl text-white tracking-wider leading-none mb-6">
              WE DON'T DO
              <br />
              <span style={{ WebkitTextStroke: '2px #FF6B00', color: 'transparent' }}>AVERAGE.</span>
            </h2>
            <p className="font-body text-gray-400 text-lg leading-relaxed mb-8">
              Born in a small kitchen in Bangalore, CrunchCo was built on one obsessive belief: snacks should be an <em className="text-white not-italic font-semibold">experience</em>, not an afterthought. Every chip we make carries that spirit.
            </p>

            {/* Bar visual */}
            {[['Crunchiness Level', 99], ['Flavor Intensity', 95], ['Freshness Score', 100]].map(([label, val]) => (
              <div key={label} className="mb-4">
                <div className="flex justify-between font-body text-sm text-gray-400 mb-1">
                  <span>{label}</span>
                  <span className="text-[#FF6B00] font-semibold">{val}%</span>
                </div>
                <div className="h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${val}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #FF6B00, #FFD93D)' }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right: Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((feat, i) => {
              const Icon = iconMap[feat.icon];
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  whileHover={{ scale: 1.03, borderColor: feat.color }}
                  className="bg-[#1A1A1A] border border-white/5 rounded-2xl p-6 transition-all duration-300 group"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${feat.color}20`, border: `1px solid ${feat.color}30` }}
                  >
                    <Icon size={22} style={{ color: feat.color }} />
                  </div>
                  <h3 className="font-body font-bold text-white text-lg mb-2">{feat.title}</h3>
                  <p className="font-body text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
