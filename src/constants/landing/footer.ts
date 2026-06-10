export type FooterColumn = { heading: string; links: string[] };

export const FOOTER_COLUMNS: FooterColumn[] = [
  { heading: "Product", links: ["Features", "How it works", "GST", "Pricing", "Security"] },
  { heading: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { heading: "Resources", links: ["Help centre", "Setup guide", "GST guide", "Status"] },
  { heading: "Legal", links: ["Privacy", "Terms", "Data processing"] },
];
