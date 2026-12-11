import type { ServiceKey } from "@/data/profile";

const common = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ServiceIcon({ k }: { k: ServiceKey }) {
  switch (k) {
    case "events":
      return (
        <svg {...common} aria-hidden>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
          <path d="M12 13.2l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" />
        </svg>
      );
    case "video":
      return (
        <svg {...common} aria-hidden>
          <rect x="2.5" y="6" width="14" height="12" rx="2" />
          <path d="M16.5 10.5l5-3v9l-5-3z" />
          <path d="M7.5 9.5l4 2.5-4 2.5z" fill="currentColor" />
        </svg>
      );
    case "design":
      return (
        <svg {...common} aria-hidden>
          <path d="M12 3l8.5 15H3.5z" />
          <circle cx="12" cy="13" r="2.6" />
          <path d="M3 21h18" />
        </svg>
      );
    case "photo":
      return (
        <svg {...common} aria-hidden>
          <path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
          <circle cx="12" cy="13.5" r="3.8" />
          <circle cx="12" cy="13.5" r="1.4" />
        </svg>
      );
    case "social":
      return (
        <svg {...common} aria-hidden>
          <circle cx="6" cy="12" r="2.6" />
          <circle cx="18" cy="5.5" r="2.6" />
          <circle cx="18" cy="18.5" r="2.6" />
          <path d="M8.3 10.8l7.4-4M8.3 13.2l7.4 4" />
        </svg>
      );
    case "pr":
      return (
        <svg {...common} aria-hidden>
          <path d="M3 10v4a1 1 0 0 0 1 1h2l5 4V5L6 9H4a1 1 0 0 0-1 1z" />
          <path d="M15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" />
        </svg>
      );
  }
}
