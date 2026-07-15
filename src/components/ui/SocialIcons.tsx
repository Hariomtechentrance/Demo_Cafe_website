import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14 9h3V5.6c-.5-.07-1.66-.2-3-.2-2.9 0-4.5 1.66-4.5 4.6V13H6.5v3.6H9.5V22H13v-5.4h3l.5-3.6h-3.5v-2.6c0-.9.3-1.4 1-1.4Z" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4 3h4.3l4 5.6L16.8 3H20l-6.3 7.8L20.4 21H16l-4.4-6.1L6.9 21H3.6l6.7-8.3L4 3Z" />
    </svg>
  );
}

export function TiktokIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14.5 3c.4 2.2 1.9 3.6 4.5 3.8v3c-1.6 0-3-.4-4.3-1.3v6.4c0 3.4-2.5 5.8-5.6 5.8S3.5 17.9 3.5 14.6c0-3.2 2.4-5.6 5.5-5.8v3.1c-1.3.2-2.3 1.2-2.3 2.7 0 1.6 1.3 2.7 2.7 2.7 1.5 0 2.8-1.2 2.8-3V3h2.3Z" />
    </svg>
  );
}
