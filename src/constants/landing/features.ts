import type { IconName } from "@/components/common/Icon";

export type Feature = { icon: IconName; title: string; body: string };

export const MANAGER_FEATURES: Feature[] = [
  {
    icon: "Screen",
    title: "Screens, movies & shows",
    body: "Add as many rooms, films and showtimes as you need.",
  },
  {
    icon: "Ticket",
    title: "Log tickets per category",
    body: "Set price and tickets sold. Revenue totals as you type.",
  },
  {
    icon: "Clock",
    title: "Close the day in one tap",
    body: "Locks the numbers and keeps past entries read-only.",
  },
];

export const OWNER_FEATURES: Feature[] = [
  {
    icon: "Chart",
    title: "Revenue at a glance",
    body: "Today, this month, this year — by screen, movie or show.",
  },
  {
    icon: "Receipt",
    title: "GST, always reconciled",
    body: "Collected GST rolled up by day, month and year.",
  },
  {
    icon: "Shield",
    title: "Approve devices & access",
    body: "You approve new devices and assign managers to theatres.",
  },
];
