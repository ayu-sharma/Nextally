import type { Metadata } from "next";
import { OwnerDashboard } from "@/components/dashboard/owner/OwnerDashboard";

export const metadata: Metadata = {
  title: "Owner console — Nextally",
  description: "Revenue, GST, profit and device approvals across all your theatres.",
};

export default function OwnerPage() {
  return <OwnerDashboard />;
}
