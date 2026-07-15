import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: "solid" | "outline";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export function Button({
  children,
  to,
  href,
  variant = "outline",
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const base =
    "relative inline-flex items-center justify-center px-8 py-3 text-sm tracking-[0.15em] uppercase font-body font-medium overflow-hidden group";
  const styles =
    variant === "solid"
      ? "bg-gold text-ink shadow-[0_0_0_0_rgba(230,169,54,0)] hover:shadow-[0_0_28px_4px_rgba(230,169,54,0.55)] transition-shadow duration-300"
      : "border border-gold/70 text-gold";

  const content = (
    <motion.span
      whileHover="hover"
      initial="rest"
      className={`${base} ${styles} ${className}`}
    >
      {variant === "outline" && (
        <motion.span
          variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
          transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
          style={{ originX: 0 }}
          className="absolute inset-0 bg-gold"
        />
      )}
      <motion.span
        variants={
          variant === "outline"
            ? { rest: { color: "#e6a936" }, hover: { color: "#0a0a0a" } }
            : undefined
        }
        className="relative z-10"
      >
        {children}
      </motion.span>
    </motion.span>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className="cursor-pointer">
      {content}
    </button>
  );
}
