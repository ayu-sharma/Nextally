export type GstRow = { cat: string; price: number; gst: string; sold: number };

export const GST_ROWS: GstRow[] = [
  { cat: "Silver", price: 150, gst: "12%", sold: 50 },
  { cat: "Gold", price: 250, gst: "18%", sold: 40 },
  { cat: "Platinum", price: 400, gst: "18%", sold: 20 },
];

export const GST_BULLETS: string[] = [
  "A GST rate per ticket category",
  "Tax pulled from what you actually collect",
  "Daily, monthly and yearly totals",
];
