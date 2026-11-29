/**
 * Site navigation. Items support one level of children, which renders as a
 * dropdown on desktop and an expandable group on mobile. Add future sections
 * (for example Solutions, Vendors or Partner Directory) here.
 */
export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = NavLink & {
  children?: NavLink[];
  /** Hide from the desktop bar (the logo already links home); still shown in the mobile menu. */
  mobileOnly?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/", mobileOnly: true },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "ASEAN Market Launch Programme",
        href: "/services/asean-market-launch-programme",
        description: "A structured 90-day programme to test and build your pipeline.",
      },
      {
        label: "ASEAN Market Validation",
        href: "/services/asean-market-validation",
        description: "Test demand, segments and partners before committing resources.",
      },
      {
        label: "Fractional ASEAN Sales Leadership",
        href: "/services/fractional-asean-sales-leadership",
        description: "Founder-led regional selling as an extension of your team.",
      },
      {
        label: "ASEAN Channel Development",
        href: "/services/asean-channel-development",
        description: "Recruit and activate partners that generate pipeline.",
      },
    ],
  },
  { label: "Technology Focus", href: "/technology-focus" },
  { label: "ASEAN Markets", href: "/asean-markets" },
  { label: "Why Us", href: "/why-us" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta = {
  label: "Book an introductory call",
  href: "/contact",
} as const;

export const enquiryCta = {
  label: "Send a written enquiry",
  href: "/contact#enquiry",
} as const;
