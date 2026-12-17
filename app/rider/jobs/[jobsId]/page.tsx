"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { acceptRiderJob, updateRiderJobStatus } from "@/store/riderSlice";
import { RiderJob } from "@rider/types";
import { DeliveringSheet } from "@rider/components/deliverySheet";
import { HeadToPickupSheet } from "../../_features/components/headToPickupSheet";
import { DeliveryRequestSheet } from "../../_features/components/deliveryRequestSheet";

type DeliveryStage = "request" | "pickup" | "delivering" | "confirm";

export default function RiderJobFlowPage(): React.ReactElement {
  const router = useRouter();
  const params = useParams<{ jobId: string }>();
  const dispatch = useDispatch<AppDispatch>();

  const jobId = decodeURIComponent(params?.jobId ?? "");
  const job = useSelector((state: RootState) =>
    state.rider.jobs.find((item: RiderJob) => item.id === jobId),
  );

  const [stage, setStage] = React.useState<DeliveryStage>(
    job?.status === "accepted"
      ? "pickup"
      : job?.status === "picked-up"
        ? "delivering"
        : "request",
  );
  const [codeDigits, setCodeDigits] = React.useState<string[]>([
    "4",
    "9",
    "",
    "",
  ]);

  const reference = job?.reference ?? "FT-2022";
  const pickupName = job?.restaurant
    ? `Pickup · ${job.restaurant}`
    : "Pickup · Main Kitchen";
  const pickupSub = "Lekki Phase 1 · 1.2km away";
  const dropoffPhone = "09034139434";
  const dropoffAddress =
    job?.customerAddress || "12, Admiralty Way, Lekki Phase 1.";
  const price = job?.deliveryFee
    ? `₦${job.deliveryFee.toLocaleString()}`
    : "₦2,500";
  const totalTrip = job?.distanceKm ? `${job.distanceKm}km` : "4.4km";
  const buyerNote =
    (job as { note?: string } | undefined)?.note ||
    "Call me once you get to Lekki";

  const handleCodeChange = (index: number, value: string) => {
    setCodeDigits((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleAccept = () => {
    if (job) {
      dispatch(acceptRiderJob(job.id));
    }
    setStage("pickup");
  };

  if (stage === "confirm") {
    return (
      <div className="rider-confirm-enter flex min-h-dvh flex-col bg-white">
        <header className="flex h-14 items-center border-b border-[#f0f1f3] px-3">
          <button
            type="button"
            onClick={() => setStage("delivering")}
            aria-label="Back"
            className="flex h-9 w-9 items-center justify-center text-[#101828]"
          >
            <span className="text-[22px] leading-none">←</span>
          </button>
          <p className="ml-1 text-[14px] font-extrabold text-[#303743]">
            Confirm delivery
          </p>
        </header>

        <main className="flex flex-1 flex-col px-4 pb-5 pt-5">
          <div className="flex items-start justify-between pb-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d51b72] text-[11px] font-black text-white">
                A
              </span>
              <div>
                <p className="text-[9px] font-bold text-[#d51b72]">
                  #{reference}
                </p>
                <p className="mt-2 text-[15px] font-extrabold leading-5 text-[#303743]">
                  12, Admiralty Way,
                  <br />
                  Lekki Phase 1.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <p className="text-[9px] font-bold text-[#1689ef]">
                12 mins · 4.8km
              </p>
              <a
                href={`tel:${dropoffPhone}`}
                aria-label="Call customer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dfe3e8] text-[#303743]"
              >
                ☎
              </a>
            </div>
          </div>

          <div className="border-t border-[#edf0f3] pt-5">
            <p className="text-[13px] font-extrabold text-[#303743]">
              Enter the customer&apos;s code.
            </p>
            <p className="mt-1 text-[9px] text-[#969da7]">
              They can ask it in their Order&apos;s tracking.
            </p>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {["4", "4", "4", "4"].map((digit, index) => (
                <input
                  key={index}
                  value={digit}
                  readOnly
                  inputMode="numeric"
                  aria-label={`Delivery code digit ${index + 1}`}
                  className="h-16 w-full rounded-md border-2 border-[#1689ef] bg-white text-center text-[24px] font-black text-[#303743] outline-none"
                />
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#edf0f3] pt-4">
            <p className="text-[9px] text-[#969da7]">
              Your earnings for this trip
            </p>
            <p className="text-[12px] font-black text-[#303743]">₦2,500</p>
          </div>
          <button
            type="button"
            disabled
            className="mt-4 h-11 w-full rounded-md bg-[#edf0f3] text-[10px] font-bold text-[#a5aab1]"
          >
            Customer not responding?
          </button>

          <div className="mt-auto pt-5">
            <button
              type="button"
              onClick={() => {
                if (job)
                  dispatch(
                    updateRiderJobStatus({
                      jobId: job.id,
                      status: "delivered",
                    }),
                  );
                router.push("/rider/jobs");
              }}
              className="h-11 w-full rounded-md bg-[#1689ef] text-[12px] font-bold text-white"
            >
              Complete delivery
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col justify-end bg-[#e8ebee]">
      {/* Stylized Map Background + Orange Route */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[56vh] overflow-hidden bg-[#f2f3f5]"
      >
        <div className="absolute left-[46%] top-[24%] h-14 w-24 -rotate-[28deg] rounded-sm bg-[#97e06b]" />
        <div className="absolute left-[38%] top-[33%] h-12 w-24 -rotate-[28deg] rounded-sm bg-[#97e06b]" />
        <div className="absolute left-[63%] top-[22%] h-24 w-28 -rotate-[28deg] rounded-sm bg-[#93cdf7]" />
        <div className="absolute left-[18%] top-[56%] h-16 w-20 -rotate-[28deg] rounded-sm bg-[#97e06b]" />

        <svg
          viewBox="0 0 400 460"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-20 150 L420 20 M-20 250 L420 110 M-20 350 L420 210 M90 -20 L210 470 M200 -20 L330 470 M310 -20 L420 390"
            stroke="#ffffff"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          <polyline
            className="rider-route-line"
            points="118,52 152,66 138,80 264,158 122,262 178,342 156,455"
            stroke="#ff5900"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="152" cy="66" r="6" fill="#ff5900" />
        </svg>

        <div className="rider-marker-pulse absolute left-[26%] top-[7%] flex h-10 w-10 items-center justify-center rounded-full border-[5px] border-[#ff5900] bg-white shadow-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5900]" />
        </div>
      </div>

      {/* Bottom Sheet Container */}
      <section
        key={stage}
        className="rider-sheet-enter relative z-10 mt-auto rounded-t-3xl bg-white px-5 pb-6 pt-5 shadow-[0_-6px_24px_rgba(16,24,40,0.08)]"
      >
        {stage === "request" && (
          <DeliveryRequestSheet
            reference={reference}
            pickupName={pickupName}
            pickupSub={pickupSub}
            dropoffPhone={dropoffPhone}
            dropoffAddress={dropoffAddress}
            price={price}
            totalTrip={totalTrip}
            onDecline={() => router.push("/rider/jobs")}
            onAccept={handleAccept}
          />
        )}

        {stage === "pickup" && (
          <HeadToPickupSheet
            reference={reference}
            pickupName={pickupName}
            pickupSub={pickupSub}
            codeDigits={codeDigits}
            onCodeChange={handleCodeChange}
            onNavigate={() => setStage("delivering")}
            onConfirmPickup={() => setStage("delivering")}
          />
        )}

        {stage === "delivering" && (
          <DeliveringSheet
            reference={reference}
            dropoffAddress={dropoffAddress}
            dropoffPhone={dropoffPhone}
            buyerNote={buyerNote}
            onNavigate={() => setStage("pickup")}
            onConfirmDelivery={() => setStage("confirm")}
          />
        )}
      </section>
    </div>
  );
}
