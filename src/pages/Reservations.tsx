import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Scene } from "@/components/three/Scene";
import { BistroSet } from "@/components/three/BistroSet";
import { PendantLamp } from "@/components/three/PendantLamp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FloatField } from "@/components/ui/FloatField";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const partySizes = ["1 guest", "2 guests", "3 guests", "4 guests", "5–6 guests", "7+ guests"];

export function Reservations() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  useScrollReveal(formRef, { y: 30 });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="relative h-[60vh] w-full overflow-hidden bg-ink">
        <Scene cameraPosition={[0, 1, 4.6]} fov={45} className="absolute inset-0">
          <BistroSet position={[0, -1, 0]} />
          <PendantLamp position={[0, 1.7, 0]} />
        </Scene>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center bg-gradient-to-b from-transparent via-ink/20 to-ink">
          <span className="eyebrow">Reservations</span>
          <h1 className="text-5xl md:text-6xl text-cream text-balance max-w-2xl">
            Save your table
          </h1>
          <p className="text-muted max-w-md text-base font-body">
            Tell us when you're coming — we'll have a seat by the window ready.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 py-24">
        <SectionHeading
          eyebrow="Request a Table"
          title="Book your visit"
          subtitle="We'll confirm by email or phone within a few hours. For same-day requests, call us directly."
        />

        <div ref={formRef} className="mt-14">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex min-h-[320px] flex-col items-center justify-center gap-3 border border-gold/20 bg-panel/60 rounded-sm p-10 text-center"
            >
              <span className="text-gold text-3xl font-display">Request sent</span>
              <p className="text-muted text-sm max-w-xs">
                We&apos;ve received your reservation request and will confirm
                shortly. Thank you for choosing Ember.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <FloatField name="name" label="Full Name" required />
                <FloatField name="phone" label="Phone Number" type="tel" required />
              </div>
              <FloatField name="email" label="Email" type="email" required />
              <div className="grid gap-8 sm:grid-cols-3">
                <FloatField name="date" label="Date" type="date" required />
                <FloatField name="time" label="Time" type="time" required />
                <FloatField
                  name="party"
                  label="Party Size"
                  type="select"
                  options={partySizes}
                  required
                />
              </div>
              <FloatField name="notes" label="Special Requests (optional)" type="textarea" />
              <Button type="submit" variant="solid" className="w-fit">
                Request Reservation
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
