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
        label: "APAC Market Launch Programme",
        href: "/services/apac-market-launch-programme",
        description: "A structured 90-day programme to test and build your pipeline.",
      },
      {
        label: "Asia-Pacific Market Validation",
        href: "/services/asia-pacific-market-validation",
        description: "Test demand, segments and partners before committing resources.",
      },
      {
        label: "Fractional APAC Sales Leadership",
        href: "/services/fractional-apac-sales-leadership",
        description: "Dedicated regional sales leadership as an extension of your team.",
      },
      {
        label: "Asia-Pacific Channel Development",
        href: "/services/asia-pacific-channel-development",
        description: "Recruit and activate partners that generate pipeline.",
      },
    ],
  },
  { label: "Technology Focus", href: "/technology-focus" },
  { label: "Markets", href: "/asia-pacific-markets" },
  { label: "Why Us", href: "/why-us" },
  { label: "Resources", href: "/resources" },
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
