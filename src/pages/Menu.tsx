import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MenuCard, type MenuItem } from "@/components/ui/MenuCard";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { dishImages } from "@/data/images";

const categories = ["Coffee", "Cold Brew", "Pastries", "Bar"] as const;
type Category = (typeof categories)[number];

const menu: Record<Category, MenuItem[]> = {
  Coffee: [
    { name: "Cortado Ember", description: "Double ristretto, steamed milk, cinnamon dust.", price: "$5.50", image: dishImages.espressoCup },
    { name: "Amber Latte", description: "House blend, oat milk, whisper of maple.", price: "$6.00", image: dishImages.latteArt },
    { name: "Single Origin Pour-Over", description: "Rotating micro-lot, brewed to order.", price: "$6.50", image: dishImages.pourOver },
    { name: "Flat White", description: "Double shot, velvet microfoam.", price: "$5.75", image: dishImages.flatWhite },
  ],
  "Cold Brew": [
    { name: "Ember Cold Brew", description: "18-hour steep, served over ice.", price: "$5.25", image: dishImages.coldBrew },
    { name: "Nitro Draft", description: "Cascading nitrogen pour, naturally sweet.", price: "$6.25", image: dishImages.nitroDraft },
    { name: "Iced Honey Oat Latte", description: "Cold brew, oat milk, wildflower honey.", price: "$6.50", image: dishImages.icedLatte },
  ],
  Pastries: [
    { name: "Almond Croissant", description: "Laminated dough, toasted almond, citrus zest.", price: "$4.75", image: dishImages.croissant },
    { name: "Cardamom Bun", description: "Slow-proofed, cardamom sugar crust.", price: "$4.25", image: dishImages.cinnamonBun },
    { name: "Dark Chocolate Cookie", description: "Single-origin cacao, flaked sea salt.", price: "$3.75", image: dishImages.chocolateCookie },
    { name: "Glazed Ring Donut", description: "Brioche dough, vanilla bean glaze.", price: "$3.95", image: dishImages.glazedDonut },
    { name: "Ember Chocolate Cake", description: "Dark cocoa sponge, espresso ganache.", price: "$6.25", image: dishImages.chocolateCake },
    { name: "House Granola Bowl", description: "Oat clusters, yogurt, seasonal fruit.", price: "$7.00", image: dishImages.granolaBowl },
  ],
  Bar: [
    { name: "Espresso Martini", description: "Vodka, fresh espresso, coffee liqueur.", price: "$12.00", image: dishImages.espressoMartini },
    { name: "House Red", description: "Natural blend, low intervention, served chilled.", price: "$9.00", image: dishImages.redWine },
    { name: "Amber Old Fashioned", description: "Bourbon, demerara, orange oils.", price: "$13.00", image: dishImages.oldFashioned },
  ],
};

export function Menu() {
  const [active, setActive] = useState<Category>("Coffee");
  const gridRef = useRef<HTMLDivElement>(null);

  useScrollReveal(gridRef, { stagger: ":scope > *", y: 40 });

  return (
    <div className="mx-auto max-w-6xl px-6 pt-36 pb-28">
      <SectionHeading
        eyebrow="The Menu"
        title="Made in-house, every morning"
        subtitle="Beans roasted weekly, pastries baked from scratch. Prices in USD."
      />

      <div className="mt-12 flex justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`relative px-5 py-2.5 text-sm tracking-[0.1em] uppercase font-body transition-colors ${
              active === cat ? "text-ink" : "text-cream/80 hover:text-gold"
            }`}
          >
            {active === cat && (
              <motion.span
                layoutId="tab-bg"
                className="absolute inset-0 bg-gold rounded-sm"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        ))}
      </div>

      <div ref={gridRef} className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {menu[active].map((item) => (
            <MenuCard key={item.name} {...item} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
