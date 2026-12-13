"use client";

import React from "react";
import { Navigation, Phone } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

export default function RiderJobDetailPage(): React.ReactElement {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const jobId = params?.id ? decodeURIComponent(params.id) : "";
  const job = useSelector((state: RootState) =>
    state.rider.jobs.find((item) => item.id === jobId),
  );

  if (!job) {
    return (
      <div className="p-6 text-center">
        <p className="text-sm font-bold text-ink">Job not found</p>
        <button
          type="button"
          onClick={() => router.push("/rider/jobs")}
          className="mt-4 text-[12px] font-bold text-primary"
        >
          Back to jobs
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-full overflow-hidden bg-[#edf0f3]">
      <div className="h-[66dvh] overflow-hidden bg-[#e9ecef] relative">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              "linear-gradient(30deg, transparent 48%, #fff 49%, #fff 53%, transparent 54%), linear-gradient(145deg, #dceee4 0 25%, #edf0f1 25% 62%, #cfe2eb 62% 100%)",
            backgroundSize: "90px 70px, 100% 100%",
          }}
        />
        <div className="absolute left-[24%] top-[26%] h-12 w-12 rounded-full bg-[#ff4d20]/10">
          <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-[#ff4d20] bg-white shadow" />
        </div>
        <div className="absolute bottom-[8%] right-[9%] h-3 w-3 rounded-sm bg-[#d51b72] shadow" />
      </div>

      <section className="absolute bottom-0 left-0 right-0 rounded-t-lg bg-white px-4 pb-4 pt-3 shadow-[0_-8px_30px_rgba(20,28,38,0.12)]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#dfe3e8]" />
        <p className="mb-2 text-[13px] font-extrabold text-[#303743]">
          New Delivery Request
        </p>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[9px] font-bold text-[#d51b72]">
              #{job.reference}
            </p>
            <p className="mt-1 text-[14px] font-extrabold text-[#303743]">
              Pickup - Main Kitchen
            </p>
            <p className="mt-1 text-[9px] text-[#737b87]">
              Lagos Phase 1 · 12km away
            </p>
          </div>
          <p className="text-[9px] text-[#9aa0a8]">12 mins ago</p>
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-md bg-[#f7f8fa] p-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#d51b72] text-[11px] font-black text-white">
            A
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-extrabold text-[#303743]">
              Drop off- 09034139434
            </p>
            <p className="mt-1 text-[9px] text-[#737b87]">
              {job.customerAddress}
            </p>
          </div>
          <button
            type="button"
            aria-label="Call customer"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow"
          >
            <Phone className="h-4 w-4 text-[#303743]" />
          </button>
        </div>
        <div className="mt-3 grid grid-cols-2 border-t border-[#edf0f3] pt-2">
          <div>
            <p className="text-[11px] font-extrabold text-[#303743]">
              ₦{job.deliveryFee.toLocaleString()}
            </p>
            <p className="mt-0.5 text-[8px] text-[#9aa0a8]">Price</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold text-[#303743]">
              {job.distanceKm}km
            </p>
            <p className="mt-0.5 text-[8px] text-[#9aa0a8]">Total trip</p>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => router.push("/rider/jobs")}
            className="h-11 flex-1 rounded-md bg-[#f3f4f6] text-[11px] font-bold text-[#8b929d]"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => router.push("/rider/active")}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#1689ef] text-[11px] font-bold text-white"
          >
            <Navigation className="h-4 w-4" />
            Accept delivery
          </button>
        </div>
      </section>
    </div>
  );
}
