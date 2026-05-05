export default function Marquee() {
  const items = ['🔥 BLAZIN\' BBQ', '✨ PINK SALT', '🌶️ JALAPEÑO FURY', '🧀 CHEDDAR THUNDER', '🌊 SEA & VINEGAR', '💀 GHOST PEPPER X'];
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div className="overflow-hidden border-y border-[#FF6B00]/20 bg-[#FF6B00]/5 py-4 relative">
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="font-display text-lg tracking-[0.2em] text-[#FF6B00]/70 flex-shrink-0">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
