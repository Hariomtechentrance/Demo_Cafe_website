import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { OrbitControls } from "@react-three/drei";
import { Scene } from "@/components/three/Scene";
import { CoffeeBeans } from "@/components/three/CoffeeBeans";
import { EspressoMachine } from "@/components/three/EspressoMachine";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useInView } from "@/hooks/useInView";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { dishImages } from "@/data/images";

const milestones = [
  {
    year: "2014",
    title: "One roaster, one warehouse",
    body: "Ember started with a single drum roaster and a handful of regulars who forgave the burnt first batches.",
  },
  {
    year: "2017",
    title: "Direct trade partnerships",
    body: "We began sourcing straight from three family farms in Huila and Yirgacheffe — better beans, fairer pay.",
  },
  {
    year: "2020",
    title: "The Portside cafe opens",
    body: "A small room, big windows, and the smell of cardamom buns every morning at six.",
  },
  {
    year: "Today",
    title: "Still roasting in small batches",
    body: "Same philosophy, same patience. We'd rather do one thing well than many things fast.",
  },
];

const values = [
  { title: "Source Honestly", body: "Direct relationships with growers, transparent pricing, every season." },
  { title: "Roast Patiently", body: "Small batches, slow curves, tasted and adjusted by hand." },
  { title: "Serve Warmly", body: "No rush, no scripts — just people who care about your morning." },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
};

export function About() {
  const headlineRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const photoImgRef = useRef<HTMLDivElement>(null);
  const [craftRef, craftInView] = useInView<HTMLDivElement>();
  const craftHeadingRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!headlineRef.current) return;
    const ctx = gsap.context(() => {
      const words = headlineRef.current!.querySelectorAll(".word");
      const tl = gsap.timeline({ delay: reducedMotion ? 0 : 0.3 });
      tl.set(headlineRef.current, { opacity: 1 });
      if (reducedMotion) {
        gsap.set(words, { opacity: 1, y: 0 });
        gsap.set(".hero-fade", { opacity: 1, y: 0 });
      } else {
        tl.fromTo(
          words,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out" },
        ).fromTo(
          ".hero-fade",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" },
          "-=0.5",
        );
      }
    }, headlineRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !timelineRef.current || !lineFillRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 75%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        },
      );
    }, timelineRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !photoRef.current || !photoImgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoImgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: photoRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, photoRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  useScrollReveal(craftHeadingRef, { y: 20 });

  return (
    <div>
      {/* HERO */}
      <section className="relative h-[80vh] w-full overflow-hidden bg-ink flex items-center justify-center">
        <Scene cameraPosition={[0, 0.5, 6]} className="absolute inset-0 opacity-70">
          <CoffeeBeans count={40} radius={2.6} />
        </Scene>
        <div
          ref={headlineRef}
          style={{ opacity: 0 }}
          className="relative z-10 text-center px-6 flex flex-col items-center gap-4"
        >
          <span className="hero-fade eyebrow">Our Story · Est. 2014</span>
          <h1 className="text-5xl md:text-6xl leading-[1.05] text-cream text-balance max-w-2xl">
            <span className="word inline-block">A</span>{" "}
            <span className="word inline-block">decade</span>{" "}
            <span className="word inline-block">of</span>{" "}
            <span className="word inline-block italic text-gold">slow</span>{" "}
            <span className="word inline-block">mornings.</span>
          </h1>
          <p className="hero-fade text-muted max-w-md text-base font-body">
            From one drum roaster in a warehouse to a room full of regulars —
            here's how Ember came to be.
          </p>
        </div>
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted text-xs tracking-[0.3em] uppercase"
        >
          Scroll
        </motion.div>
      </section>

      {/* PULL QUOTE */}
      <section className="border-y border-gold/10 bg-panel/30">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-2xl px-6 py-20 text-center flex flex-col items-center gap-6"
        >
          <p className="text-3xl md:text-4xl font-display italic text-cream text-balance leading-snug">
            "We'd rather pour one perfect cup than a hundred forgettable
            ones."
          </p>
          <span className="eyebrow">— The Ember Kitchen</span>
        </motion.div>
      </section>

      {/* TIMELINE */}
      <section className="mx-auto max-w-2xl px-6 py-28">
        <SectionHeading eyebrow="How We Got Here" title="A short, honest history" align="left" />

        <div ref={timelineRef} className="relative mt-16 pl-9">
          <div className="absolute left-[3px] top-1 bottom-1 w-px bg-gold/15" />
          <div
            ref={lineFillRef}
            className="absolute left-[3px] top-1 bottom-1 w-px bg-gold origin-top"
            style={reducedMotion ? undefined : { transform: "scaleY(0)" }}
          />

          <div className="flex flex-col gap-14">
            {milestones.map((m) => (
              <motion.div key={m.year} {...fadeUp} className="relative">
                <span className="absolute -left-9 top-1.5 h-2 w-2 rounded-full bg-gold ring-4 ring-ink" />
                <span className="text-gold font-display text-xl">{m.year}</span>
                <h3 className="text-2xl md:text-3xl text-cream mt-1 mb-2">{m.title}</h3>
                <p className="text-muted max-w-md">{m.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO */}
      <section ref={photoRef} className="relative h-[55vh] w-full overflow-hidden">
        <div ref={photoImgRef} className="absolute -top-[10%] left-0 right-0 h-[120%]">
          <img
            src={dishImages.cafeInterior}
            alt="Inside the Ember cafe"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gold/15 mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
          <span className="eyebrow">The Room</span>
          <h2 className="text-4xl md:text-5xl text-cream text-balance max-w-xl">
            Big windows, warm light, no rush
          </h2>
          <Button to="/reservations" variant="solid">
            Reserve a Seat
          </Button>
        </div>
      </section>

      {/* CRAFT */}
      <section
        ref={craftRef}
        className="relative h-[75vh] w-full overflow-hidden border-t border-gold/10 bg-panel/30"
      >
        {craftInView && (
          <Scene cameraPosition={[1.4, 0.9, 2.6]} fov={40} className="absolute inset-0">
            <EspressoMachine position={[0, -0.3, 0]} scale={1.1} />
            {!reducedMotion && (
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.8}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 3}
              />
            )}
          </Scene>
        )}
        <div
          ref={craftHeadingRef}
          className="pointer-events-none absolute inset-x-0 top-16 flex flex-col items-center text-center gap-3 px-6"
        >
          <span className="eyebrow">Our Craft</span>
          <h2 className="text-4xl md:text-5xl text-cream text-balance max-w-xl">
            Pulled by hand, every time
          </h2>
        </div>
      </section>

      {/* VALUES */}
      <section className="border-t border-gold/10 bg-panel/40">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <SectionHeading eyebrow="What We Believe" title="Three things we won't compromise on" />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                className="border border-gold/15 bg-panel/60 p-8 rounded-sm transition-colors duration-500 hover:border-gold/40"
              >
                <h3 className="text-2xl text-cream mb-3">{v.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <motion.section {...fadeUp} className="mx-auto max-w-6xl px-6 py-28 text-center">
        <h2 className="text-4xl md:text-5xl text-cream mb-6">Taste it for yourself.</h2>
        <p className="text-muted max-w-md mx-auto mb-10">
          Browse the menu, or come find us — the window seat is usually free.
        </p>
        <div className="flex justify-center gap-4">
          <Button to="/menu" variant="solid">
            View Menu
          </Button>
          <Button to="/contact" variant="outline">
            Visit Us
          </Button>
        </div>
      </motion.section>
    </div>
  );
}
