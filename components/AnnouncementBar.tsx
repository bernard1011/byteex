interface AnnouncementBarProps {
  text?: string;
}

export default function AnnouncementBar({ text }: AnnouncementBarProps) {
  const items = text
    ? text.split("|").map((s) => s.trim())
    : [
        "CONSCIOUSLY MADE BUTTER SOFT STAPLES FOR EVERY DAY (OR NIGHT)",
        "FREE SHIPPING on orders > $200",
        "easy 45 day return window.",
      ];

 const SingleGroup = () => (
    <span className="flex items-center mx-24">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="tracking-[0.15em] uppercase opacity-90">
            {item}
          </span>
          {i < items.length - 1 && (
            <span className="inline-flex items-center mx-6">
              <span className="h-3 w-px bg-current opacity-30" aria-hidden="true" />
            </span>
          )}
        </span>
      ))}
    </span>
  );

  return (
    <div className="bg-[#F9F0E5] text-[#565656] text-[10px] md:text-xs py-2.5 overflow-hidden">
      <style>{`
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          display: flex;
          width: max-content;
          animation: ticker 130s linear infinite;
          white-space: nowrap;
          will-change: transform;
        }
      `}</style>
      <div className="ticker-track">
        
        {Array.from({ length: 8 }).map((_, i) => (
         <SingleGroup key={i} />
        ))}
      </div>
    </div>
  );
}