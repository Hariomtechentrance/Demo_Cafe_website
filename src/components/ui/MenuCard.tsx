import { motion } from "framer-motion";

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

export function MenuCard({ name, description, price, image }: MenuItem) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col rounded-sm border border-gold/20 bg-panel/70 backdrop-blur-sm overflow-hidden transition-shadow duration-500 hover:shadow-[0_0_36px_-4px_rgba(230,169,54,0.45)]"
    >
      <div className="h-56 w-full overflow-hidden bg-panel-light/60">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
      <div className="flex flex-col gap-2 p-6 border-t border-gold/15">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl text-cream font-display">{name}</h3>
          <span className="text-gold-light font-body text-sm tracking-wider">{price}</span>
        </div>
        <p className="text-muted text-sm leading-relaxed">{description}</p>
      </div>
      <div className="pointer-events-none absolute inset-0 border border-gold/0 group-hover:border-gold/60 transition-colors duration-500" />
    </motion.article>
  );
}
