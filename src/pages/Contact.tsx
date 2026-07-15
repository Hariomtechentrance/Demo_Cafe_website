import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Scene } from "@/components/three/Scene";
import { SteamParticles } from "@/components/three/SteamParticles";
import { LocationPin } from "@/components/three/LocationPin";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FloatField } from "@/components/ui/FloatField";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
] as const;

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  useScrollReveal(formRef, { y: 30 });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 h-[50vh] opacity-40 pointer-events-none">
        <Scene cameraPosition={[0, 0, 6]} shadows={false}>
          <SteamParticles count={80} origin={[0, -1, 0]} height={4} spread={2.5} />
        </Scene>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pt-36 pb-28">
        <SectionHeading
          eyebrow="Visit"
          title="Come find us"
          subtitle="We're open every day. Stop by, or send a note ahead."
        />

        <div className="mt-16 grid gap-16 md:grid-cols-2">
          <div className="flex flex-col gap-10">
            <div className="h-40 w-40">
              <Scene cameraPosition={[0, 0, 3]} shadows={false} dust={false}>
                <LocationPin scale={0.7} />
              </Scene>
            </div>
            <div>
              <h4 className="eyebrow mb-3">Address</h4>
              <p className="text-cream/90 text-lg font-display">
                14 Ember Lane
                <br />
                Portside District
              </p>
            </div>
            <div>
              <h4 className="eyebrow mb-3">Hours</h4>
              <ul className="text-cream/80 text-sm space-y-2 font-body max-w-xs">
                <li className="flex justify-between"><span>Mon – Fri</span><span>7:00 – 19:00</span></li>
                <li className="flex justify-between"><span>Saturday</span><span>8:00 – 20:00</span></li>
                <li className="flex justify-between"><span>Sunday</span><span>8:00 – 17:00</span></li>
              </ul>
            </div>
            <div>
              <h4 className="eyebrow mb-3">Contact</h4>
              <p className="text-cream/80 text-sm">
                hello@embercafe.com
                <br />
                (555) 014-2287
              </p>
            </div>
          </div>

          <div ref={formRef}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 border border-gold/20 bg-panel/60 rounded-sm p-10 text-center"
              >
                <span className="text-gold text-3xl font-display">Thank you</span>
                <p className="text-muted text-sm max-w-xs">
                  We&apos;ve received your note and will get back to you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {fields.map((field) => (
                  <FloatField key={field.name} {...field} />
                ))}
                <FloatField name="message" label="Message" type="textarea" />
                <Button type="submit" variant="solid" className="w-fit">
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
