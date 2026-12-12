"use client";

import React from "react";
import { MapPin, Navigation, PackageCheck } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { updateRiderJobStatus } from "@/store/riderSlice";

export default function RiderActivePage(): React.ReactElement {
  const dispatch = useDispatch<AppDispatch>();
  const { jobs, activeJobId } = useSelector((state: RootState) => state.rider);
  const job = jobs.find((item) => item.id === activeJobId);

  if (!job) {
    return <div className="px-3 pt-3"><div className="rounded-lg bg-surface p-8 text-center"><Navigation className="mx-auto h-6 w-6 text-ink-muted" /><p className="mt-3 text-sm font-bold text-ink">No active delivery</p><p className="mt-1 text-[11px] text-ink-muted">Accept a job to start a ride.</p></div></div>;
  }

  return (
    <div className="min-h-full px-3 pt-3 pb-4">
      <header className="mb-3"><p className="text-[10px] font-semibold text-ink-muted">Active delivery</p><h1 className="text-base font-extrabold text-ink">#{job.reference}</h1></header>
      <div className="h-52 overflow-hidden rounded-lg bg-[#dce8ef] relative"><div className="absolute inset-0 bg-[linear-gradient(135deg,#dce8ef_25%,#eaf1f4_25%,#eaf1f4_50%,#dce8ef_50%,#dce8ef_75%,#eaf1f4_75%)] bg-[length:28px_28px]" /><div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-primary shadow-lg"><Navigation className="mx-auto mt-2 h-4 w-4 text-white" /></div></div>
      <section className="mt-3 rounded-lg bg-surface p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <p className="sr-only">{job.customerName}</p>
        <div className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" /><div><p className="text-[12px] font-extrabold text-ink">{job.customerAddress}</p><p className="mt-1 text-[10px] text-ink-muted">{job.distanceKm} km · {job.estimatedMinutes} min</p></div></div>
        <div className="mt-3 space-y-1 border-t border-brand-border/60 pt-3">{job.items.map((item) => <p key={item} className="text-[11px] text-ink-secondary">• {item}</p>)}</div>
        {job.status === "accepted" ? <button type="button" onClick={() => dispatch(updateRiderJobStatus({ jobId: job.id, status: "picked-up" }))} className="mt-4 h-11 w-full rounded-lg bg-primary text-[12px] font-bold text-white">Confirm pickup</button> : <button type="button" onClick={() => dispatch(updateRiderJobStatus({ jobId: job.id, status: "delivered" }))} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[12px] font-bold text-white"><PackageCheck className="h-4 w-4" />Confirm delivered</button>}
      </section>
    </div>
  );
}
