import type { IconName } from "@/components/common/Icon";

export type HowStep = { n: string; title: string; body: string; icon: IconName };

export const HOW_STEPS: HowStep[] = [
  {
    n: "01",
    title: "Set up your screens",
    body: "Add rooms, movies and showtimes once.",
    icon: "Screen",
  },
  {
    n: "02",
    title: "Log each show's tickets",
    body: "Enter tickets sold. Revenue and GST compute on the spot.",
    icon: "Ticket",
  },
  {
    n: "03",
    title: "Watch the money add up",
    body: "The dashboard updates live — revenue and GST, by period.",
    icon: "Chart",
  },
];
