import type { ComponentType, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ---------- Service icons (keyed by service id) ---------- */

function TendersIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M9 4h6l3 3v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
      <path d="M14 4v4h4" />
      <path d="m9 13 2 2 4-4" />
    </svg>
  );
}

function FinanceIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M3 18V8m4 10V5m4 13v-7m4 7V9m4 9V6" />
      <path d="M2 21h20" />
    </svg>
  );
}

function DevelopmentIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
    </svg>
  );
}

function IsoIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M12 2 4 5v6c0 5 3.5 8 8 11 4.5-3 8-6 8-11V5l-8-3Z" />
      <path d="m8.5 12 2.5 2.5 4.5-4.5" />
    </svg>
  );
}

function StrategyIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.5" fill="currentColor" />
      <path d="M12 1v3M12 20v3M1 12h3M20 12h3" />
    </svg>
  );
}

function DigitalIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M8 20h8M12 16v4" />
      <path d="m8 11 2-2 2 2 3-3" />
    </svg>
  );
}

export const serviceIcons: Record<string, ComponentType<IconProps>> = {
  tenders: TendersIcon,
  finance: FinanceIcon,
  development: DevelopmentIcon,
  iso: IsoIcon,
  strategy: StrategyIcon,
  digital: DigitalIcon,
};

/* ---------- Sector icons (keyed by index in dict.sectors.items) ---------- */

function IndustrialIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M3 21V10l6 4V10l6 4V7l3 1.5V21H3Z" />
      <path d="M7 21v-3M12 21v-3M17 21v-3" />
    </svg>
  );
}

function ConstructionIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M3 21h18M5 21V8l7-5 7 5v13" />
      <path d="M9 21v-5h6v5M9 11h6" />
    </svg>
  );
}

function TechIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9h6v6H9zM9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" />
    </svg>
  );
}

function HealthIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M12 21s-7-4.5-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 6c-2.2 4.5-9.2 9-9.2 9Z" />
      <path d="M12 9v5M9.5 11.5h5" />
    </svg>
  );
}

function EnergyIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M13 2 4 14h7l-2 8 9-12h-7l2-8Z" />
    </svg>
  );
}

function HospitalityIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
      <path d="M3 11h18v6H3zM3 17v3M21 17v3M8 11V8h8v3" />
    </svg>
  );
}

function EducationIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M12 4 2 9l10 5 10-5-10-5Z" />
      <path d="M6 11v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5M22 9v5" />
    </svg>
  );
}

export const sectorIcons: ComponentType<IconProps>[] = [
  IndustrialIcon,
  ConstructionIcon,
  TechIcon,
  HealthIcon,
  EnergyIcon,
  HospitalityIcon,
  EducationIcon,
];

/* ---------- Utility icons ---------- */

export function CheckIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="m4 12 5 5L20 6" />
    </svg>
  );
}

export function ArrowIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PhoneIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 5 5L19 14l2 5v0a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function MailIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function GlobeIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

export function MapPinIcon(p: IconProps) {
  return (
    <svg {...base} {...p} aria-hidden>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

/* ---------- Social / brand icons (filled, official Simple Icons paths) ---------- */

const brandBase = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "currentColor",
};

export function InstagramIcon(p: IconProps) {
  return (
    <svg {...brandBase} {...p} aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

export function FacebookIcon(p: IconProps) {
  return (
    <svg {...brandBase} {...p} aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function TikTokIcon(p: IconProps) {
  return (
    <svg {...brandBase} {...p} aria-hidden>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}
