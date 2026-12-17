"use client";

import React, { useState } from "react";
import { Bike, MapPin, Search, UserRound, Utensils } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { acceptRiderJob } from "@/store/riderSlice";
import { RiderJob } from "@rider/types";
import Header from "@/app/rider/_features/components/rider-header";

export default function RiderJobsPage(): React.ReactElement {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [query, setQuery] = useState("");
  const { jobs, isOnline } = useSelector((state: RootState) => state.rider);
  const availableJobs = jobs.filter((job) => job.status === "available");
  const [filter, setFilter] = React.useState<"new" | "done" | "delivered">(
    "new",
  );

  return (
    <div className="rider-fade-up min-h-full bg-white px-4 pb-6 pt-4">
      {/* Header */}

      <Header query={query} setQuery={setQuery} />

      {/* Stats Cards */}
      <section className="mt-4 grid grid-cols-2 gap-3">
        <div className="relative flex flex-col justify-between rounded-xl bg-[#0d8bf2] p-3.5 text-white">
          <div className="flex items-start justify-between">
            <p className="text-[18px] font-bold tracking-tight">₦176,000</p>
            <Utensils className="h-5 w-5 text-white/90" strokeWidth={1.75} />
          </div>
          <p className="mt-2 text-[11px] font-medium text-white/85">
            Amount earned
          </p>
        </div>

        <div className="relative flex flex-col justify-between rounded-xl bg-[#e6007a] p-3.5 text-white">
          <div className="flex items-start justify-between">
            <p className="text-[18px] font-bold tracking-tight">92</p>
            <Utensils className="h-5 w-5 text-white/90" strokeWidth={1.75} />
          </div>
          <p className="mt-2 text-[11px] font-medium text-white/85">
            Delivery Completed
          </p>
        </div>
      </section>

      {/* Filter Pills */}
      <div className="mt-4 flex items-center gap-2">
        {(
          [
            ["new", "New orders"],
            ["done", "Done"],
            ["delivered", "Delivered"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
              filter === key
                ? "bg-[#1d1d1f] text-white"
                : "bg-[#f2f4f7] text-[#667085] hover:bg-[#e4e7ec]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Order Cards */}
      <div className="mt-4 space-y-3.5">
        {availableJobs.map((job: RiderJob, index: number) => (
          <article
            key={job.id}
            className="rider-fade-up rounded-2xl border border-[#eaecf0] bg-white p-4 shadow-[0_1px_3px_rgba(16,24,40,0.03)]"
            style={{ animationDelay: `${100 + index * 90}ms` }}
          >
            {/* Card Header */}
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-[#1d2939]">
                #{job.reference}
              </p>
              <p className="text-[11px] font-medium text-[#98a2b3]">
                12 mins ago
              </p>
            </div>

            {/* Route Timeline */}
            <div className="relative mt-3.5 space-y-4">
              {/* Vertical Connector Line */}
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-[17px] top-8 w-[1.5px] bg-[#1d2939]"
              />

              {/* Pickup Row */}
              <div className="relative flex items-start gap-3">
                <div className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e6007a] text-white">
                  <Bike className="h-4 w-4" strokeWidth={2.2} />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-[14px] font-bold text-[#101828]">
                    Pickup <span className="mx-0.5 text-[#98a2b3]">·</span> Main
                    Kitchen
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#475467]">
                    Lekki Phase 1{" "}
                    <span className="mx-0.5 text-[#98a2b3]">·</span> 1.2km away
                  </p>
                </div>
              </div>

              {/* Drop-off Row */}
              <div className="relative flex items-start gap-3">
                <div className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#18181b] text-white">
                  <Utensils className="h-4 w-4" strokeWidth={2} />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-[14px] font-bold text-[#101828]">
                    Drop off <span className="mx-0.5 text-[#98a2b3]">·</span>{" "}
                    09034139434
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#475467]">
                    {job.customerAddress || "12, Admiralty Way, Lekki Phase 1."}
                  </p>
                </div>
              </div>
            </div>

            {/* Price & Distance Summary Boxes */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-[#fafafa] px-3.5 py-2.5">
                <p className="text-[15px] font-bold text-[#101828]">
                  ₦{job.deliveryFee.toLocaleString()}
                </p>
                <p className="mt-0.5 text-[11px] text-[#667085]">Price</p>
              </div>
              <div className="rounded-xl bg-[#fafafa] px-3.5 py-2.5">
                <p className="text-[15px] font-bold text-[#101828]">
                  {job.distanceKm}km
                </p>
                <p className="mt-0.5 text-[11px] text-[#667085]">Total trip</p>
              </div>
            </div>

            {/* Action Footer */}
            <div className="mt-4 flex items-center gap-3 border-t border-[#f2f4f7] pt-3.5">
              <button
                type="button"
                className="h-10 flex-1 rounded-lg bg-transparent text-[13px] font-semibold text-[#344054] transition-colors hover:bg-[#f9fafb]"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => {
                  dispatch(acceptRiderJob(job.id));
                  router.push(`/rider/jobs/${encodeURIComponent(job.id)}`);
                }}
                className="rider-press h-10 flex-1 rounded-lg bg-[#0d8bf2] text-[13px] font-semibold text-white transition-colors hover:bg-[#0b7ad6]"
              >
                Accept delivery
              </button>
            </div>
          </article>
        ))}

        {availableJobs.length === 0 && (
          <div className="rounded-2xl border border-[#eaecf0] bg-white px-4 py-10 text-center">
            <MapPin className="mx-auto h-6 w-6 text-[#98a2b3]" />
            <p className="mt-3 text-[13px] font-bold text-[#101828]">
              No new orders
            </p>
            <p className="mt-1 text-[11px] text-[#667085]">
              New delivery requests will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
