"use client";

import React from "react";
import { MapPin, Navigation, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { acceptRiderJob } from "@/store/riderSlice";
import { RiderJob } from "@rider/types";

export default function RiderJobsPage(): React.ReactElement {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { jobs, profile, isOnline } = useSelector((state: RootState) => state.rider);
  const availableJobs = jobs.filter((job) => job.status === "available");

  return (
    <div className="min-h-full px-3 pt-3 pb-4">
      <header className="mb-3 flex h-10 items-center justify-between">
        <div>
          <p className="text-[10px] font-semibold text-ink-muted">Welcome back</p>
          <h1 className="text-base font-extrabold text-ink">{profile.name}</h1>
        </div>
        <div className="flex h-10 items-center gap-2 rounded-full bg-surface px-3 text-[11px] font-bold text-ink">
          <span className={`h-2 w-2 rounded-full ${isOnline ? "bg-success" : "bg-ink-muted"}`} />
          {isOnline ? "Online" : "Offline"}
        </div>
      </header>

      <article className="mb-3 grid h-24 grid-cols-3 items-center rounded-lg bg-primary px-4 text-white">
        <div><p className="text-2xl font-black">{availableJobs.length}</p><p className="text-[10px] text-white/80">Available</p></div>
        <div><p className="text-2xl font-black">₦4,000</p><p className="text-[10px] text-white/80">Today</p></div>
        <div><p className="flex items-center text-xl font-black"><Star className="mr-1 h-4 w-4 fill-white" />{profile.rating}</p><p className="text-[10px] text-white/80">Rating</p></div>
      </article>

      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-extrabold text-ink">Available jobs</h2>
        <span className="text-[10px] font-semibold text-ink-muted">{availableJobs.length} nearby</span>
      </div>

      <div className="space-y-2">
        {availableJobs.map((job: RiderJob) => (
          <article key={job.id} className="rounded-lg bg-surface px-3 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0"><p className="text-[13px] font-extrabold text-ink">#{job.reference}</p><p className="mt-1 text-[11px] font-semibold text-ink-secondary">{job.restaurant}</p></div>
              <p className="text-[13px] font-black text-primary">₦{job.deliveryFee.toLocaleString()}</p>
            </div>
            <div className="mt-3 flex items-center gap-2 text-[10px] font-semibold text-ink-muted"><MapPin className="h-3.5 w-3.5" /><span className="truncate">{job.customerAddress}</span></div>
            <div className="mt-2 flex items-center gap-3 text-[10px] font-semibold text-ink-muted"><span>{job.distanceKm} km away</span><span>{job.estimatedMinutes} min</span></div>
            <button type="button" onClick={() => { dispatch(acceptRiderJob(job.id)); router.push(`/rider/jobs/${encodeURIComponent(job.id)}`); }} className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[11px] font-bold text-white"><Navigation className="h-4 w-4" />Accept delivery</button>
          </article>
        ))}
      </div>
    </div>
  );
}
