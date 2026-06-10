import type { Metadata } from "next";
import { ManagerDashboard } from "@/components/dashboard/manager/ManagerDashboard";

export const metadata: Metadata = {
  title: "Manager console — Nextally",
  description: "Record ticket sales, track shows, and close the day with auto-calculated GST.",
};

export default function ManagerPage() {
  return <ManagerDashboard />;
}
