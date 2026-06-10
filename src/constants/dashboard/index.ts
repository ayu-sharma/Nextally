import type { IconName } from "@/components/common/Icon";

/* ---------------------------------------------------------------------------
   Shared helpers & types
--------------------------------------------------------------------------- */

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/** Compact INR like ₹14.2L / ₹1.6Cr for big figures. */
export function inrCompact(n: number) {
  if (n >= 1_00_00_000) return "₹" + (n / 1_00_00_000).toFixed(2) + "Cr";
  if (n >= 1_00_000) return "₹" + (n / 1_00_000).toFixed(1) + "L";
  if (n >= 1_000) return "₹" + (n / 1_000).toFixed(1) + "K";
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

export type Kpi = {
  label: string;
  value: number;
  /** "inr" → compact rupee, "inrFull" → full rupee, "plain" → number, "%" suffix. */
  format: "inr" | "inrFull" | "plain";
  delta?: string;
  trend?: "up" | "down";
  icon: IconName;
  hint?: string;
};

/* ---------------------------------------------------------------------------
   Ticket categories (price + GST slab) — the source of truth for the calculator
--------------------------------------------------------------------------- */

export type TicketCategory = {
  name: string;
  price: number;
  /** GST rate as a fraction, e.g. 0.12 or 0.18 */
  gstRate: number;
};

export const TICKET_CATEGORIES: TicketCategory[] = [
  { name: "Silver", price: 150, gstRate: 0.12 },
  { name: "Gold", price: 250, gstRate: 0.18 },
  { name: "Platinum", price: 400, gstRate: 0.18 },
];

export const MOVIES = ["Avengers", "Superman", "Jawan", "Dune", "Pushpa 2", "Kalki"];
export const SCREENS = ["Screen 1", "Screen 2", "Screen 3", "Screen 4"];
export const SHOW_TIMES = ["10:00 AM", "01:15 PM", "04:00 PM", "07:00 PM", "09:45 PM"];

/* ---------------------------------------------------------------------------
   Manager dashboard data
--------------------------------------------------------------------------- */

export const MANAGER_KPIS: Kpi[] = [
  { label: "Today's revenue", value: 52340, format: "inrFull", delta: "+12%", trend: "up", icon: "Wallet" },
  { label: "Today's GST", value: 8137, format: "inrFull", delta: "+9%", trend: "up", icon: "Receipt" },
  { label: "Tickets sold", value: 1450, format: "plain", delta: "+6%", trend: "up", icon: "Ticket" },
  { label: "Shows today", value: 24, format: "plain", icon: "Clock" },
  { label: "Movies running", value: 6, format: "plain", icon: "Film" },
  { label: "Active screens", value: 8, format: "plain", icon: "Screen" },
];

export type NowPlaying = {
  movie: string;
  screen: string;
  time: string;
  status: "live" | "upcoming" | "done";
  occupancy: number; // percent
};

export const NOW_PLAYING: NowPlaying[] = [
  { movie: "Avengers", screen: "Screen 1", time: "07:00 PM", status: "live", occupancy: 86 },
  { movie: "Pushpa 2", screen: "Screen 2", time: "06:30 PM", status: "live", occupancy: 72 },
  { movie: "Jawan", screen: "Screen 3", time: "07:15 PM", status: "live", occupancy: 64 },
  { movie: "Dune", screen: "Screen 4", time: "09:45 PM", status: "upcoming", occupancy: 0 },
  { movie: "Superman", screen: "Screen 1", time: "04:00 PM", status: "done", occupancy: 91 },
];

export type Sale = {
  movie: string;
  screen: string;
  time: string;
  tickets: number;
  revenue: number;
  gst: number;
};

export const RECENT_SALES: Sale[] = [
  { movie: "Avengers", screen: "Screen 1", time: "10:00 AM", tickets: 110, revenue: 25500, gst: 4012 },
  { movie: "Superman", screen: "Screen 2", time: "02:00 PM", tickets: 86, revenue: 18000, gst: 2745 },
  { movie: "Jawan", screen: "Screen 3", time: "07:00 PM", tickets: 132, revenue: 31200, gst: 4760 },
  { movie: "Dune", screen: "Screen 4", time: "11:30 AM", tickets: 98, revenue: 22800, gst: 3478 },
  { movie: "Pushpa 2", screen: "Screen 2", time: "06:30 PM", tickets: 154, revenue: 38900, gst: 5934 },
  { movie: "Kalki", screen: "Screen 1", time: "09:45 PM", tickets: 121, revenue: 29300, gst: 4470 },
];

/* ---------------------------------------------------------------------------
   Owner dashboard data
--------------------------------------------------------------------------- */

export const OWNER_KPIS: Kpi[] = [
  { label: "Today's revenue", value: 184500, format: "inrFull", delta: "+8%", trend: "up", icon: "Wallet" },
  { label: "This month", value: 4820000, format: "inr", delta: "+11%", trend: "up", icon: "Calendar" },
  { label: "This year", value: 16200000, format: "inr", delta: "+14%", trend: "up", icon: "TrendUp" },
  { label: "GST payable", value: 2410000, format: "inr", delta: "this yr", icon: "Receipt", hint: "Collected & reconciled" },
];

export const OWNER_SECONDARY: Kpi[] = [
  { label: "Net profit (YTD)", value: 6800000, format: "inr", delta: "+5%", trend: "up", icon: "TrendUp" },
  { label: "Operating loss", value: 320000, format: "inr", delta: "-2%", trend: "down", icon: "TrendDown", hint: "Across all theatres" },
  { label: "Theatres", value: 4, format: "plain", icon: "Building" },
  { label: "Active managers", value: 7, format: "plain", icon: "Users" },
];

export type MonthPoint = { month: string; revenue: number; gst: number };

export const REVENUE_SERIES: MonthPoint[] = [
  { month: "Jul", revenue: 980000, gst: 152000 },
  { month: "Aug", revenue: 1120000, gst: 176000 },
  { month: "Sep", revenue: 1040000, gst: 163000 },
  { month: "Oct", revenue: 1380000, gst: 214000 },
  { month: "Nov", revenue: 1260000, gst: 198000 },
  { month: "Dec", revenue: 1720000, gst: 268000 },
  { month: "Jan", revenue: 1480000, gst: 231000 },
  { month: "Feb", revenue: 1340000, gst: 209000 },
  { month: "Mar", revenue: 1610000, gst: 252000 },
  { month: "Apr", revenue: 1390000, gst: 217000 },
  { month: "May", revenue: 1820000, gst: 284000 },
  { month: "Jun", revenue: 1660000, gst: 259000 },
];

export type TheatreRow = {
  name: string;
  location: string;
  screens: number;
  revenue: number;
  gst: number;
  trend: "up" | "down";
  delta: string;
};

export const THEATRES: TheatreRow[] = [
  { name: "Nextally Kangra", location: "Kangra, HP", screens: 4, revenue: 5240000, gst: 818000, trend: "up", delta: "+12%" },
  { name: "Nextally Dharamshala", location: "Dharamshala, HP", screens: 3, revenue: 4120000, gst: 643000, trend: "up", delta: "+7%" },
  { name: "Nextally Mandi", location: "Mandi, HP", screens: 2, revenue: 3380000, gst: 528000, trend: "down", delta: "-3%" },
  { name: "Nextally Shimla", location: "Shimla, HP", screens: 5, revenue: 3460000, gst: 540000, trend: "up", delta: "+9%" },
];

export type ManagerRow = {
  name: string;
  theatre: string;
  status: "online" | "offline";
  lastActive: string;
  initials: string;
};

export const MANAGERS: ManagerRow[] = [
  { name: "Rohit Sharma", theatre: "Nextally Kangra", status: "online", lastActive: "now", initials: "RS" },
  { name: "Priya Menon", theatre: "Nextally Dharamshala", status: "online", lastActive: "4m ago", initials: "PM" },
  { name: "Aman Verma", theatre: "Nextally Mandi", status: "offline", lastActive: "2h ago", initials: "AV" },
  { name: "Neha Kapoor", theatre: "Nextally Shimla", status: "online", lastActive: "12m ago", initials: "NK" },
];

export type DeviceRequest = {
  id: string;
  user: string;
  theatre: string;
  device: string;
  location: string;
  when: string;
};

export const DEVICE_REQUESTS: DeviceRequest[] = [
  { id: "d1", user: "Aman Verma", theatre: "Nextally Mandi", device: "Chrome · Windows", location: "Mandi, HP", when: "2 min ago" },
  { id: "d2", user: "Neha Kapoor", theatre: "Nextally Shimla", device: "Safari · iPhone", location: "Shimla, HP", when: "26 min ago" },
  { id: "d3", user: "Priya Menon", theatre: "Nextally Dharamshala", device: "Edge · Windows", location: "Dharamshala, HP", when: "1 hr ago" },
];

export const TOP_MOVIES: { movie: string; revenue: number; share: number }[] = [
  { movie: "Pushpa 2", revenue: 4280000, share: 92 },
  { movie: "Jawan", revenue: 3120000, share: 67 },
  { movie: "Kalki", revenue: 2740000, share: 59 },
  { movie: "Avengers", revenue: 2210000, share: 47 },
  { movie: "Dune", revenue: 1680000, share: 36 },
];
