interface MarqueeBannerProps {
  items: string[];
}

export function MarqueeBanner({ items }: MarqueeBannerProps) {
  const line = items.join("   ✺   ") + "   ✺   ";

  return (
    <div className="relative overflow-hidden border-y border-gold/15 bg-gold py-3">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="px-4 whitespace-nowrap text-sm md:text-base tracking-[0.15em] uppercase font-body font-medium text-ink"
          >
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}
