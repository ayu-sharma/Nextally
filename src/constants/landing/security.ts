import type { IconName } from "@/components/common/Icon";

export type SecurityItem = { icon: IconName; title: string; body: string };

export const SECURITY_ITEMS: SecurityItem[] = [
  {
    icon: "Device",
    title: "Device approval",
    body: "New device? The owner approves it first.",
  },
  {
    icon: "Lock",
    title: "Owner approves access",
    body: "Set how many devices an account can use.",
  },
  {
    icon: "Shield",
    title: "Role-based by design",
    body: "Financial controls stay with the owner.",
  },
  {
    icon: "Receipt",
    title: "Locked reports",
    body: "Closed days turn read-only.",
  },
];
