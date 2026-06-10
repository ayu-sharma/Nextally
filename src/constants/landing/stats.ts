export type StatItem = {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export const STATS: StatItem[] = [
  { target: 12, suffix: "s", label: "To log a show" },
  { target: 4, label: "GST slabs handled" },
  { target: 100, suffix: "%", label: "GST automated" },
  { target: 0, label: "Year-end spreadsheets" },
];
