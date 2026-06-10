"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@/components/common/Icon";
import { Panel, PanelHeader } from "@/components/dashboard/Panel";
import { DEVICE_REQUESTS } from "@/constants/dashboard";

export function DeviceApprovals() {
  const [requests, setRequests] = useState(DEVICE_REQUESTS);

  const resolve = (id: string) => setRequests((prev) => prev.filter((r) => r.id !== id));

  return (
    <Panel>
      <PanelHeader
        title="Device approvals"
        subtitle="New sign-ins waiting for your approval"
        action={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose/10 px-2.5 py-1 text-[11px] font-medium text-rose">
            <Icon.Device className="h-3.5 w-3.5" /> {requests.length} pending
          </span>
        }
      />
      <div className="p-3">
        <AnimatePresence mode="popLayout">
          {requests.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-10 text-center"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                <Icon.Check className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-medium text-foreground">All caught up</p>
              <p className="text-xs text-foreground/55">No devices waiting for approval.</p>
            </motion.div>
          ) : (
            requests.map((r) => (
              <motion.div
                key={r.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 40, transition: { duration: 0.25 } }}
                className="mb-2 flex items-center gap-3 rounded-xl border border-black/[0.07] bg-panel/30 p-3 last:mb-0"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-foreground/60 shadow-card">
                  <Icon.Device className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-foreground">{r.user}</div>
                  <div className="truncate text-xs text-foreground/55">
                    {r.device} · {r.location} · {r.when}
                  </div>
                  <div className="text-[11px] text-foreground/45">{r.theatre}</div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    onClick={() => resolve(r.id)}
                    aria-label="Deny"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-black/[0.1] text-foreground/50 transition-colors hover:bg-rose/10 hover:text-rose"
                  >
                    <Icon.Close className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => resolve(r.id)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-semibold text-background transition-opacity hover:opacity-90"
                  >
                    <Icon.Check className="h-4 w-4" /> Approve
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </Panel>
  );
}
