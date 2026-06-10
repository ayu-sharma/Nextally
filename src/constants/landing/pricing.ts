export type PricingTier = {
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  features: string[];
  cta: string;
  featured: boolean;
};

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Single Screen",
    price: "₹0",
    cadence: "/ forever",
    tagline: "For one room getting started.",
    features: ["1 screen", "Unlimited shows & sales", "Auto GST totals", "Owner + 1 manager"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Theatre",
    price: "₹1,499",
    cadence: "/ month",
    tagline: "For a full house with a few screens.",
    features: [
      "Up to 6 screens",
      "Daily closing reports",
      "Device approval & roles",
      "Revenue by movie & screen",
      "Yearly GST exports",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Circuit",
    price: "Custom",
    cadence: "",
    tagline: "For owners running multiple theatres.",
    features: [
      "Unlimited screens",
      "Multi-theatre rollups",
      "Profit & loss views",
      "Priority support",
      "Onboarding help",
    ],
    cta: "Talk to us",
    featured: false,
  },
];
