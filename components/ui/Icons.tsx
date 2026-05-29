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
