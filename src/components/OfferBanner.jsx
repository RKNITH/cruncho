import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Timer, Tag } from 'lucide-react';

function useCountdown(seconds) {
  const [time, setTime] = useState(seconds);
  useEffect(() => {
    const t = setInterval(() => setTime(p => (p > 0 ? p - 1 : seconds)), 1000);
    return () => clearInterval(t);
  }, [seconds]);
  const h = String(Math.floor(time / 3600)).padStart(2, '0');
  const m = String(Math.floor((time % 3600) / 60)).padStart(2, '0');
  const s = String(time % 60).padStart(2, '0');
  return [h, m, s];
}

function Digit({ val }) {
  return (
    <div className="bg-[#0D0D0D]/60 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center border border-white/10">
      <span className="font-display text-2xl sm:text-3xl text-white tracking-wider">{val}</span>
    </div>
  );
}

export default function OfferBanner() {
  const [h, m, s] = useCountdown(86399);

  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #FF6B00 0%, #FF2D2D 50%, #8B00FF 100%)' }} />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
        >
          <Tag size={14} className="text-white" />
          <span className="font-body text-white text-xs font-semibold tracking-widest uppercase">Limited Time Offer</span>
        </motion.div>

        <h2 className="font-display text-5xl sm:text-7xl text-white tracking-wider leading-none mb-3">
          30% OFF
        </h2>
        <p className="font-body text-white/80 text-xl mb-2">on your first order of 3+ bags</p>
        <p className="font-accent text-white text-2xl mb-10 rotate-1">Use code: CRUNCH30 🔥</p>

        {/* Countdown */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <Timer size={20} className="text-white/60" />
          <div className="flex items-center gap-2">
            <Digit val={h} />
            <span className="font-display text-2xl text-white/60">:</span>
            <Digit val={m} />
            <span className="font-display text-2xl text-white/60">:</span>
            <Digit val={s} />
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.07, boxShadow: '0 10px 50px rgba(0,0,0,0.4)' }}
          whileTap={{ scale: 0.97 }}
          onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-white text-[#FF6B00] font-body font-bold text-base tracking-wide px-10 py-4 rounded-full hover:bg-yellow-50 transition-colors shadow-2xl"
        >
          Claim Your Deal Now →
        </motion.button>
      </motion.div>
    </section>
  );
}
