/** Static seed data for the animated hero dashboard preview. */

export const DASHBOARD_BARS: number[] = [38, 52, 44, 67, 58, 79, 71, 92, 84, 73, 96, 88];

export type DashboardRange = {
  id: string;
  title: string;
  total: string;
  delta: string;
  bars: number[];
};

/** Revenue chart ranges the hero preview auto-cycles through. */
export const DASHBOARD_RANGES: DashboardRange[] = [
  {
    id: "1M",
    title: "this month",
    total: "₹14.2L",
    delta: "+8%",
    bars: [54, 68, 61, 79, 88],
  },
  {
    id: "6M",
    title: "last 6 months",
    total: "₹78.6L",
    delta: "+11%",
    bars: [52, 64, 57, 73, 81, 90],
  },
  {
    id: "12M",
    title: "last 12 months",
    total: "₹1.62Cr",
    delta: "+14%",
    bars: DASHBOARD_BARS,
  },
];

export type DashboardRow = [movie: string, show: string, revenue: string, gst: string];

export const DASHBOARD_ROWS: DashboardRow[] = [
  ["Avengers", "10:00 AM", "₹25,500", "₹4,012"],
  ["Superman", "02:00 PM", "₹18,000", "₹2,745"],
  ["Jawan", "07:00 PM", "₹31,200", "₹4,760"],
  ["Dune", "11:30 AM", "₹22,800", "₹3,478"],
  ["Stree 2", "01:15 PM", "₹27,400", "₹4,180"],
  ["Oppenheimer", "04:00 PM", "₹19,600", "₹2,990"],
  ["Pushpa 2", "06:30 PM", "₹38,900", "₹5,934"],
  ["Kalki", "09:45 PM", "₹29,300", "₹4,470"],
];

/** Starting values for the gently ticking KPIs. */
export const DASHBOARD_SEED = {
  today: 52340,
  gst: 241000,
};
