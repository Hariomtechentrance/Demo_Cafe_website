import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import {
  FacebookIcon,
  InstagramIcon,
  TiktokIcon,
  XIcon,
} from "@/components/ui/SocialIcons";
import { useOpenStatus } from "@/hooks/useOpenStatus";

const socials = [
  { label: "Instagram", href: "https://instagram.com/embercafe", Icon: InstagramIcon },
  { label: "Facebook", href: "https://facebook.com/embercafe", Icon: FacebookIcon },
  { label: "X", href: "https://x.com/embercafe", Icon: XIcon },
  { label: "TikTok", href: "https://tiktok.com/@embercafe", Icon: TiktokIcon },
];

const exploreLinks = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/reservations", label: "Reservations" },
  { to: "/contact", label: "Contact" },
];

const ADDRESS = "14 Ember Lane, Portside District";

function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubscribed(true);
  };

  if (subscribed) {
    return <p className="text-sm text-gold-light">You&apos;re on the list — thank you.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        required
        placeholder="Your email"
        aria-label="Email address"
        className="min-w-0 flex-1 bg-transparent border-b border-gold/30 focus:border-gold outline-none py-2 text-sm text-cream placeholder:text-muted transition-colors"
      />
      <button
        type="submit"
        className="shrink-0 border-b border-gold/30 px-2 text-xs uppercase tracking-widest text-gold hover:text-gold-light hover:border-gold transition-colors"
      >
        Join
      </button>
    </form>
  );
}

export function Footer() {
  const isOpen = useOpenStatus();

  return (
    <footer className="border-t border-gold/10 bg-panel/40">
      <div className="mx-auto max-w-6xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <h3 className="text-2xl tracking-[0.2em] font-display text-cream mb-3">
            EMBER
          </h3>
          <p className="text-muted text-sm leading-relaxed max-w-xs mb-6">
            Slow-roasted coffee, warm light, quiet mornings. A cafe built for
            people who linger.
          </p>
          <div className="flex gap-3 mb-6">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-gold/80 hover:text-ink hover:bg-gold hover:border-gold transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <h4 className="eyebrow mb-3">Stay in the loop</h4>
          <NewsletterForm />
        </div>

        <div>
          <h4 className="eyebrow mb-4">Explore</h4>
          <ul className="text-cream/80 text-sm space-y-2 font-body">
            {exploreLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-gold transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <h4 className="eyebrow">Hours</h4>
            <span
              className={`flex items-center gap-1.5 text-[11px] tracking-wide uppercase ${
                isOpen ? "text-teal" : "text-muted"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isOpen ? "bg-teal shadow-[0_0_8px_2px_rgba(53,224,200,0.6)]" : "bg-muted"
                }`}
              />
              {isOpen ? "Open now" : "Closed"}
            </span>
          </div>
          <ul className="text-cream/80 text-sm space-y-1.5 font-body">
            <li className="flex justify-between gap-8">
              <span>Mon – Fri</span>
              <span>7:00 – 19:00</span>
            </li>
            <li className="flex justify-between gap-8">
              <span>Saturday</span>
              <span>8:00 – 20:00</span>
            </li>
            <li className="flex justify-between gap-8">
              <span>Sunday</span>
              <span>8:00 – 17:00</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Visit</h4>
          <p className="text-cream/80 text-sm leading-relaxed">
            {ADDRESS}
            <br />
            hello@embercafe.com
            <br />
            (555) 014-2287
          </p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 text-sm text-gold hover:text-gold-light transition-colors tracking-wide"
          >
            Get directions →
          </a>
          <div className="mt-5">
            <Button to="/reservations" variant="outline" className="text-xs px-6 py-2.5">
              Book a Table
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/10 py-6 text-center text-xs text-muted tracking-wide">
        © {new Date().getFullYear()} Ember Coffee Co. All rights reserved.
      </div>
    </footer>
  );
}
