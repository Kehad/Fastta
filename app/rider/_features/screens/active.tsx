"use client";

import React from "react";
import { ArrowLeft, Navigation, PackageCheck, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { updateRiderJobStatus } from "@/store/riderSlice";

export default function RiderActivePage(): React.ReactElement {
  const dispatch = useDispatch<AppDispatch>();
  const [showCodeConfirmation, setShowCodeConfirmation] = React.useState(false);
  const [deliveryCode, setDeliveryCode] = React.useState(["4", "4", "4", "4"]);
  const router = useRouter();
  const { jobs, activeJobId } = useSelector((state: RootState) => state.rider);
  const job = jobs.find((item) => item.id === activeJobId);

  if (!job) {
    return (
      <div className="px-3 pt-3">
        <div className="rounded-lg bg-surface p-8 text-center">
          <Navigation className="mx-auto h-6 w-6 text-ink-muted" />
          <p className="mt-3 text-sm font-bold text-ink">No active delivery</p>
          <p className="mt-1 text-[11px] text-ink-muted">
            Accept a job to start a ride.
          </p>
        </div>
      </div>
    );
  }

  const pickedUp = job.status === "picked-up";

  if (showCodeConfirmation) {
    return (
      <div className="flex min-h-dvh flex-col bg-white">
        <header className="flex h-14 shrink-0 items-center border-b border-[#f0f1f3] px-3">
          <button
            type="button"
            onClick={() => setShowCodeConfirmation(false)}
            className="flex h-9 w-9 items-center justify-center"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5 text-[#303743]" />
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
                  #{job.reference}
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
              <button
                type="button"
                aria-label="Call customer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dfe3e8] text-[#303743]"
              >
                <Phone className="h-4 w-4" />
              </button>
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
              {deliveryCode.map((digit, index) => (
                <input
                  key={index}
                  value={digit}
                  onChange={(event) => {
                    const nextDigit = event.target.value
                      .replace(/\D/g, "")
                      .slice(-1);
                    setDeliveryCode((current) =>
                      current.map((value, currentIndex) =>
                        currentIndex === index ? nextDigit : value,
                      ),
                    );
                  }}
                  inputMode="numeric"
                  maxLength={1}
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
              onClick={() =>
                dispatch(
                  updateRiderJobStatus({ jobId: job.id, status: "delivered" }),
                )
              }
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
    <div className="relative min-h-full overflow-hidden bg-[#edf0f3]">
      <div className="h-[66dvh] overflow-hidden bg-[#dfe7e9] relative">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              "linear-gradient(28deg, transparent 47%, #fff 48%, #fff 52%, transparent 53%), linear-gradient(145deg, #dfeee3 0 24%, #edf0f1 24% 60%, #cfe2eb 60% 100%)",
            backgroundSize: "72px 64px, 100% 100%",
          }}
        />
        <div className="absolute left-[43%] top-[20%] h-24 w-24 rounded-full border-[16px] border-[#1689ef]/10">
          <Navigation className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rotate-45 text-[#1689ef]" />
        </div>
        <div className="absolute left-[26%] top-[12%] h-5 w-5 rounded-full border-[5px] border-[#ff4d20] bg-white" />
        <div className="absolute bottom-[15%] right-[16%] h-5 w-5 rounded-full border-[5px] border-[#d51b72] bg-white" />
      </div>

      <section className="absolute bottom-0 left-0 right-0 rounded-t-lg bg-white px-4 pb-4 pt-3 shadow-[0_-8px_30px_rgba(20,28,38,0.12)]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#dfe3e8]" />
        <p className="mb-2 text-[13px] font-extrabold text-[#303743]">
          {pickedUp ? "Delivering" : "Head to pickup"}
        </p>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[9px] font-bold text-[#d51b72]">
              #{job.reference}
            </p>
            <p className="mt-1 text-[14px] font-extrabold text-[#303743]">
              {pickedUp
                ? "12, Admiralty Way, Lekki Phase 1"
                : "Pickup - Main Kitchen"}
            </p>
          </div>
          <p className="text-[9px] font-bold text-[#1689ef]">
            {job.estimatedMinutes} mins · {job.distanceKm} km
          </p>
        </div>

        {pickedUp ? (
          <>
            <div className="mt-3 flex items-center justify-between rounded-md bg-[#f7f8fa] p-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d51b72] text-[11px] font-black text-white">
                  A
                </span>
                <div>
                  <p className="text-[11px] font-extrabold text-[#303743]">
                    12, Admiralty Way, Lekki Phase 1
                  </p>
                  <p className="mt-1 text-[9px] text-[#737b87]">
                    {job.customerName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Call customer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow"
              >
                <Phone className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 rounded-md bg-[#f7f8fa] px-3 py-2 text-[9px] text-[#737b87]">
              <span className="font-extrabold text-[#303743]">
                Note from the buyer:
              </span>{" "}
              Call me once you get to Lekki
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                className="h-11 flex-1 rounded-md border border-[#dfe3e8] text-[11px] font-bold text-[#1689ef]"
              >
                Navigate
              </button>
              <button
                type="button"
                onClick={() => setShowCodeConfirmation(true)}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#1689ef] text-[11px] font-bold text-white"
              >
                <PackageCheck className="h-4 w-4" />
                Confirm pickup
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="mt-3 rounded-md bg-[#f7f8fa] p-3">
              <p className="text-[11px] font-extrabold text-[#303743]">
                Mandate code
              </p>
              <p className="mt-1 text-[9px] text-[#737b87]">
                Ask the restaurant for the code
              </p>
              <div className="mt-2 flex gap-2">
                {[4, 9].map((digit) => (
                  <span
                    key={digit}
                    className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-[#1689ef] bg-white text-[18px] font-black text-[#303743]"
                  >
                    {digit}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                className="h-11 flex-1 rounded-md border border-[#dfe3e8] text-[11px] font-bold text-[#1689ef]"
              >
                Navigate
              </button>
              <button
                type="button"
                onClick={() =>
                  dispatch(
                    updateRiderJobStatus({
                      jobId: job.id,
                      status: "picked-up",
                    }),
                  )
                }
                className="h-11 flex-1 rounded-md bg-[#1689ef] text-[11px] font-bold text-white"
              >
                Confirm pickup
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
