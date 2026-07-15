import { useEffect, useState } from "react";

const HOURS: { open: number; close: number }[] = [
  { open: 8 * 60, close: 17 * 60 }, // Sunday
  { open: 7 * 60, close: 19 * 60 }, // Monday
  { open: 7 * 60, close: 19 * 60 }, // Tuesday
  { open: 7 * 60, close: 19 * 60 }, // Wednesday
  { open: 7 * 60, close: 19 * 60 }, // Thursday
  { open: 7 * 60, close: 19 * 60 }, // Friday
  { open: 8 * 60, close: 20 * 60 }, // Saturday
];

function computeIsOpen() {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const today = HOURS[now.getDay()];
  return minutes >= today.open && minutes < today.close;
}

/** Open/closed status based on the visitor's local clock — a common "today" website touch. */
export function useOpenStatus() {
  const [isOpen, setIsOpen] = useState(computeIsOpen);

  useEffect(() => {
    const id = setInterval(() => setIsOpen(computeIsOpen()), 60_000);
    return () => clearInterval(id);
  }, []);

  return isOpen;
}
