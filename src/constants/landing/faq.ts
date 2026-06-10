export type FaqItem = { q: string; a: string };

export const FAQS: FaqItem[] = [
  {
    q: "Is this a ticket-booking system?",
    a: "No. Managers log tickets sold per show; owners see revenue and GST. It's a better Excel sheet, not a booking portal.",
  },
  {
    q: "How is GST calculated?",
    a: "Each category has its own rate. Nextally pulls the GST from every sale and totals it by day, month and year.",
  },
  {
    q: "Can a movie play on multiple screens?",
    a: "Yes. A movie can run across screens, and each screen can carry different movies and showtimes.",
  },
  {
    q: "What stops edits to past data?",
    a: "Closing the day makes its records read-only. Owners can still view everything.",
  },
  {
    q: "How does device security work?",
    a: "New devices need owner approval, and you set how many devices an account can use.",
  },
  {
    q: "Do I need an accountant?",
    a: "No. Managers type tickets sold; owners get revenue and GST figures ready to file.",
  },
];
