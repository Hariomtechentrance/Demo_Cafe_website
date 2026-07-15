import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { Group } from "three";
import { Scene } from "@/components/three/Scene";
import { CoffeeCup } from "@/components/three/CoffeeCup";
import { SteamParticles } from "@/components/three/SteamParticles";
import { CoffeeBeans } from "@/components/three/CoffeeBeans";
import { BistroSet } from "@/components/three/BistroSet";
import { PendantLamp } from "@/components/three/PendantLamp";
import { PottedPlant } from "@/components/three/PottedPlant";
import { NeonSign } from "@/components/three/NeonSign";
import { ParallaxGroup } from "@/components/three/ParallaxGroup";
import { OrbitControls } from "@react-three/drei";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MenuCard, type MenuItem } from "@/components/ui/MenuCard";
import { Button } from "@/components/ui/Button";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useInView } from "@/hooks/useInView";
import { dishImages } from "@/data/images";

const features: { title: string; body: string; image: string }[] = [
  {
    title: "Ethically Sourced",
    body: "Direct-trade beans from three family farms, paid fairly every season.",
    image: dishImages.roastedBeans,
  },
  {
    title: "Living Interior",
    body: "Warm wood, low light, and greenery — a room built for lingering.",
    image: dishImages.indoorPlant,
  },
  {
    title: "Craft Bar",
    body: "Evening cocktails and natural wine, poured with the same care as our coffee.",
    image: dishImages.espressoMartini,
  },
];

const signature: MenuItem[] = [
  {
    name: "Cortado Ember",
    description: "Double ristretto, steamed milk, cinnamon dust.",
    price: "$5.50",
    image: dishImages.espressoCup,
  },
  {
    name: "Amber Latte",
    description: "House blend, oat milk, a whisper of maple.",
    price: "$6.00",
    image: dishImages.latteArt,
  },
  {
    name: "Almond Croissant",
    description: "Laminated dough, toasted almond, citrus zest.",
    price: "$4.75",
    image: dishImages.croissant,
  },
];

export function Home() {
  const headlineRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const interiorGroupRef = useRef<Group>(null);
  const [interiorSectionRef, interiorInView] = useInView<HTMLDivElement>();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!headlineRef.current) return;
    const ctx = gsap.context(() => {
      const words = headlineRef.current!.querySelectorAll(".word");
      const tl = gsap.timeline({ delay: reducedMotion ? 0 : 1.9 });
      tl.set(headlineRef.current, { opacity: 1 });
      if (reducedMotion) {
        gsap.set(words, { opacity: 1, y: 0 });
      } else {
        tl.fromTo(
          words,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: "power3.out" },
        ).fromTo(
          ".hero-fade",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" },
          "-=0.5",
        );
      }
    }, headlineRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  useScrollReveal(storyRef, { y: 30 });
  useScrollReveal(ctaRef, { y: 30 });
  useScrollReveal(featuresRef, { stagger: ":scope > *", y: 30 });

  useEffect(() => {
    if (reducedMotion || !interiorInView) return;
    const section = interiorSectionRef.current;
    const group = interiorGroupRef.current;
    if (!section || !group) return;

    const ctx = gsap.context(() => {
      gsap.to(group.rotation, {
        y: Math.PI * 0.6,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });
    return () => ctx.revert();
  }, [reducedMotion, interiorInView, interiorSectionRef]);

  return (
    <div>
      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden bg-ink">
        <Scene cameraPosition={[0, 0.4, 5.5]} className="absolute inset-0">
          {reducedMotion ? (
            <>
              <CoffeeCup position={[0, -0.1, 0]} scale={1.1} idleRotate={false} />
              <SteamParticles origin={[0, 0.35, 0]} />
            </>
          ) : (
            <ParallaxGroup strength={0.12}>
              <CoffeeCup position={[0, -0.1, 0]} scale={1.1} />
              <SteamParticles origin={[0, 0.35, 0]} />
            </ParallaxGroup>
          )}
          <CoffeeBeans count={50} radius={3.4} />
          <NeonSign text="OPEN" position={[2.1, 1.2, -1.4]} fontSize={0.4} />
          {!reducedMotion && (
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.6}
              maxPolarAngle={Math.PI / 1.9}
              minPolarAngle={Math.PI / 2.6}
            />
          )}
        </Scene>

        <div
          ref={headlineRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center"
        >
          <span className="hero-fade eyebrow">Specialty Coffee &amp; Kitchen</span>
          <h1 className="text-5xl md:text-7xl leading-[1.05] text-cream text-balance max-w-3xl">
            <span className="word inline-block">Slow</span>{" "}
            <span className="word inline-block">mornings,</span>{" "}
            <span className="word inline-block">deeply</span>{" "}
            <span className="word inline-block italic text-gold">roasted.</span>
          </h1>
          <p className="hero-fade text-muted max-w-md text-base font-body">
            A quiet corner for slow coffee and honest pastry — poured with
            care, served without hurry.
          </p>
          <div className="hero-fade pointer-events-auto flex gap-4 pt-2">
            <Button to="/menu" variant="solid">
              View Menu
            </Button>
            <Button to="/contact" variant="outline">
              Visit Us
            </Button>
          </div>
        </div>

        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted text-xs tracking-[0.3em] uppercase"
        >
          Scroll
        </motion.div>
      </section>

      <MarqueeBanner
        items={[
          "Specialty Coffee",
          "Fresh Roasted Daily",
          "Cozy Interior",
          "Craft Bar Evenings",
          "Open 7 Days",
        ]}
      />

      {/* WHY EMBER */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <div ref={featuresRef} className="grid gap-8 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col items-center text-center gap-4 border border-gold/10 bg-panel/40 rounded-sm px-6 py-10"
            >
              <div className="h-28 w-28 rounded-full overflow-hidden ring-2 ring-gold/40 ring-offset-4 ring-offset-panel">
                <img
                  src={f.image}
                  alt={f.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="text-2xl text-cream font-display">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed max-w-xs">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE POURS */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <SectionHeading
          eyebrow="Signature Pours"
          title="A few things worth the trip"
          subtitle="Rotating small-batch roasts and pastries made in-house every morning."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {signature.map((item) => (
            <MenuCard key={item.name} {...item} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Button to="/menu" variant="outline">
            See Full Menu
          </Button>
        </div>
      </section>

      {/* THE SPACE */}
      <section
        ref={interiorSectionRef}
        className="relative h-[90vh] w-full overflow-hidden border-y border-gold/10 bg-ink"
      >
        {interiorInView && (
          <Scene cameraPosition={[0, 1, 4.6]} fov={45} className="absolute inset-0">
            <group ref={interiorGroupRef}>
              <BistroSet position={[0, -1, 0]} />
              <PendantLamp position={[0, 1.7, 0]} />
              <PottedPlant position={[1.5, -1, -0.4]} scale={1.3} />
              <PottedPlant position={[-1.5, -1, 0.5]} scale={0.9} />
            </group>
          </Scene>
        )}
        <div className="pointer-events-none absolute inset-x-0 top-16 flex flex-col items-center text-center gap-3 px-6">
          <span className="eyebrow">The Space</span>
          <h2 className="text-4xl md:text-5xl text-cream text-balance max-w-xl">
            A room built for lingering
          </h2>
        </div>
      </section>

      {/* STORY TEASER */}
      <section
        ref={storyRef}
        className="border-y border-gold/10 bg-panel/40"
      >
        <div className="mx-auto max-w-4xl px-6 py-28 text-center flex flex-col items-center gap-6">
          <span className="eyebrow">Our Story</span>
          <h2 className="text-4xl md:text-5xl text-cream text-balance">
            Roasted in small batches, poured with intent.
          </h2>
          <p className="text-muted max-w-xl">
            Ember began as a single roaster in a converted warehouse. A
            decade later, the philosophy hasn&apos;t changed — source well,
            roast patiently, serve warmly.
          </p>
          <Button to="/about" variant="outline">
            Read Our Story
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="mx-auto max-w-6xl px-6 py-28 text-center">
        <h2 className="text-4xl md:text-5xl text-cream mb-6">
          Come sit with us.
        </h2>
        <p className="text-muted max-w-md mx-auto mb-10">
          Open daily. No reservations needed — just a chair by the window.
        </p>
        <Button to="/contact" variant="solid">
          Find Us
        </Button>
      </section>
    </div>
  );
}
