"use client";

import React from "react";
import { ArrowLeft, MapPin, Navigation, PackageCheck } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { updateRiderJobStatus } from "@/store/riderSlice";

export default function RiderJobDetailPage(): React.ReactElement {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const jobId = params?.id ? decodeURIComponent(params.id) : "";
  const job = useSelector((state: RootState) => state.rider.jobs.find((item) => item.id === jobId));

  if (!job) {
    return <div className="p-6 text-center"><p className="text-sm font-bold text-ink">Job not found</p><button type="button" onClick={() => router.push("/rider/jobs")} className="mt-4 text-[12px] font-bold text-primary">Back to jobs</button></div>;
  }

  return (
    <div className="min-h-full px-3 pt-3 pb-4">
      <header className="mb-3 flex h-10 items-center gap-3"><button type="button" onClick={() => router.push("/rider/jobs")} className="flex h-10 w-10 items-center justify-center rounded-full bg-surface"><ArrowLeft className="h-5 w-5" /></button><div><p className="text-[10px] font-semibold text-ink-muted">Delivery job</p><h1 className="text-base font-extrabold text-ink">#{job.reference}</h1></div></header>
      <section className="rounded-lg bg-surface p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex items-start justify-between"><div><p className="text-[13px] font-extrabold text-ink">{job.restaurant}</p><p className="mt-1 text-[11px] text-ink-muted">Customer: {job.customerName}</p></div><p className="text-[13px] font-black text-primary">₦{job.deliveryFee.toLocaleString()}</p></div>
        <div className="mt-4 flex items-start gap-2 border-t border-brand-border/60 pt-4"><MapPin className="mt-0.5 h-4 w-4 text-primary" /><div><p className="text-[12px] font-bold text-ink">{job.customerAddress}</p><p className="mt-1 text-[10px] text-ink-muted">{job.distanceKm} km · {job.estimatedMinutes} min</p></div></div>
      </section>
      <section className="mt-3 rounded-lg bg-surface p-4"><h2 className="text-[12px] font-extrabold text-ink">Items</h2><div className="mt-2 space-y-1">{job.items.map((item) => <p key={item} className="text-[11px] text-ink-secondary">• {item}</p>)}</div></section>
      {job.status === "accepted" || job.status === "picked-up" ? <button type="button" onClick={() => router.push("/rider/active")} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[12px] font-bold text-white"><Navigation className="h-4 w-4" />Open active delivery</button> : <button type="button" onClick={() => dispatch(updateRiderJobStatus({ jobId: job.id, status: "picked-up" }))} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[12px] font-bold text-white"><PackageCheck className="h-4 w-4" />Mark picked up</button>}
    </div>
  );
}
