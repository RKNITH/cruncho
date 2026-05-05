import { motion } from 'framer-motion';
import { Heart, Share2, Video, Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const socials = [
  { Icon: Heart, href: '#', label: 'Instagram' },
  { Icon: Share2, href: '#', label: 'Twitter' },
  { Icon: Video, href: '#', label: 'YouTube' },
];

const links = {
  Flavors: ["BBQ Classic", "Jalapeño Fury", "Cheddar Thunder", "Ghost Pepper X", "Sea Salt", "Pink Salt"],
  Company: ["About Us", "Our Story", "Careers", "Press Kit", "Blog"],
  Support: ["Track Order", "Returns", "Bulk Orders", "FAQ", "Contact Us"],
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer id="contact" className="relative bg-[#080808] border-t border-white/5 pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_30%_at_50%_0%,rgba(255,107,0,0.05),transparent)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <span className="text-3xl">🥨</span>
              <span className="font-display text-2xl text-white tracking-widest">CRUNCH<span className="text-[#FF6B00]">CO</span></span>
            </div>
            <p className="font-body text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
              Making boldly flavored, ridiculously crispy chips since 2020. Small batches, real ingredients, zero regrets.
            </p>

            {/* Contact info */}
            <div className="space-y-3 mb-6">
              {[
                [Mail, 'hello@crunchco.in'],
                [Phone, '+91 98765 43210'],
                [MapPin, 'Koramangala, Bangalore, KA'],
              ].map(([Icon, text]) => (
                <div key={text} className="flex items-center gap-3 font-body text-sm text-gray-500">
                  <Icon size={14} className="text-[#FF6B00] flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.15, color: '#FF6B00' }}
                  className="w-9 h-9 border border-white/10 rounded-full flex items-center justify-center text-gray-500 hover:border-[#FF6B00]/50 transition-all"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-body font-semibold text-white text-sm tracking-widest uppercase mb-5">{title}</h4>
              <ul className="space-y-3">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="font-body text-sm text-gray-500 hover:text-[#FF6B00] transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/5 pt-10 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-display text-2xl text-white tracking-widest mb-1">GET THE GOODS FIRST</h4>
              <p className="font-body text-gray-500 text-sm">New flavors, drops & deals straight to your inbox.</p>
            </div>
            {subscribed ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center gap-2 bg-[#FF6B00]/15 border border-[#FF6B00]/30 rounded-full px-6 py-3"
              >
                <span className="text-lg">🎉</span>
                <span className="font-body text-[#FF6B00] text-sm font-semibold">You're in! Check your inbox.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-0 w-full md:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="bg-[#1A1A1A] border border-white/10 rounded-l-full px-5 py-3 font-body text-sm text-white placeholder-gray-600 outline-none focus:border-[#FF6B00]/50 w-full md:w-64"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="bg-[#FF6B00] hover:bg-[#ff7a1a] text-white rounded-r-full px-5 py-3 flex items-center gap-2 font-body font-semibold text-sm transition-colors flex-shrink-0"
                >
                  <Send size={15} />
                  Subscribe
                </motion.button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-gray-600 text-xs">© 2025 CrunchCo. All rights reserved. Made with 🔥 in India.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map(link => (
              <a key={link} href="#" className="font-body text-gray-600 text-xs hover:text-[#FF6B00] transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
