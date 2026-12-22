"use client";

import React, { useRef, useState } from "react";
import { ChevronDown, ImagePlus } from "lucide-react";

export default function ManagerSettingsPage(): React.ReactElement {
  const [brandColor, setBrandColor] = useState("#FB8500");
  const [logoName, setLogoName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setLogoName(file.name);
  };

  return (
    <div className="space-y-6">
      {/* Store Profile Section */}
      <section>
        <h2 className="text-[16px] font-bold text-[#1D2939]">Store Profile</h2>
        <div className="mt-3 rounded-xl border border-[#EAECF0] bg-white p-5">
          <div className="grid gap-6 lg:grid-cols-[1fr_290px]">
            {/* Left Form Inputs */}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-[12px] font-semibold text-[#344054]">
                Business Name
                <input
                  type="text"
                  placeholder="E.g. Pounded Yam"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#E4E7EC] px-3 text-[12px] text-[#101828] placeholder:text-[#98A2B3] outline-none focus:border-[#0B84F3]"
                />
              </label>

              <label className="block text-[12px] font-semibold text-[#344054]">
                Tagline
                <input
                  type="text"
                  placeholder="E.g. Pounded Yam"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#E4E7EC] px-3 text-[12px] text-[#101828] placeholder:text-[#98A2B3] outline-none focus:border-[#0B84F3]"
                />
              </label>

              <label className="block text-[12px] font-semibold text-[#344054]">
                State
                <div className="relative mt-1.5">
                  <select
                    defaultValue=""
                    className="h-10 w-full appearance-none rounded-lg border border-[#E4E7EC] bg-white px-3 pr-8 text-[12px] text-[#667085] outline-none focus:border-[#0B84F3]"
                  >
                    <option value="" disabled>
                      E.g. Abuja
                    </option>
                    <option value="Abuja">Abuja</option>
                    <option value="Lagos">Lagos</option>
                    <option value="Osun">Osun</option>
                    <option value="Oyo">Oyo</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
                </div>
              </label>

              <label className="block text-[12px] font-semibold text-[#344054]">
                Brand Color
                <div className="mt-1.5 flex h-10 items-center gap-2.5">
                  <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFEAD5]">
                    <input
                      type="color"
                      value={brandColor}
                      onChange={(e) => setBrandColor(e.target.value.toUpperCase())}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                    <span
                      className="h-4 w-4 rounded-xs"
                      style={{ backgroundColor: brandColor }}
                    />
                  </div>
                  <span className="text-[12px] font-semibold text-[#1D2939]">
                    {brandColor}
                  </span>
                </div>
              </label>
            </div>

            {/* Right Logo Upload Box */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E4E7EC] px-4 py-5 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E0F2FE] text-[#0B84F3]">
                <ImagePlus className="h-5 w-5" />
              </div>
              <p className="mt-2.5 text-[12px] font-bold text-[#1D2939]">
                Upload Restaurant Logo
              </p>
              <p className="mt-0.5 text-[10px] text-[#98A2B3]">
                {logoName ? logoName : "Png or Jpg, min of 5mb."}
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png, image/jpeg"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-3 rounded-md bg-[#E11D74] px-4 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#be1861]"
              >
                Chose file
              </button>
            </div>
          </div>

          <button
            type="button"
            className="mt-6 h-11 w-full rounded-lg bg-[#0B84F3] text-[13px] font-bold text-white transition hover:bg-[#0973d6]"
          >
            Save Profile
          </button>
        </div>
      </section>

      {/* Ordering Options Section */}
      <section className="max-w-[520px]">
        <h2 className="text-[16px] font-bold text-[#1D2939]">Ordering Options</h2>
        <div className="mt-3 rounded-xl border border-[#EAECF0] bg-white p-5">
          <div className="divide-y divide-[#F2F4F7]">
            {[
              "Eat in (Dine - in with table numbers)",
              "Take out (Pickup)",
              "Delivery",
            ].map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-3 py-3 first:pt-0"
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-[#D0D5DD] accent-[#0B84F3]"
                />
                <span className="text-[12px] font-semibold text-[#344054]">
                  {option}
                </span>
              </label>
            ))}
          </div>

          <div className="mt-4">
            <label className="block text-[12px] font-semibold text-[#344054]">
              Takeout Packaging Fee (₦)
              <input
                type="text"
                placeholder="E.g. Pounded Yam"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#E4E7EC] px-3 text-[12px] text-[#101828] placeholder:text-[#98A2B3] outline-none focus:border-[#0B84F3]"
              />
            </label>
            <p className="mt-1.5 text-[11px] font-medium text-[#98A2B3]">
              Flat fee added when customers orders Take out
            </p>
          </div>

          <div className="mt-4 grid grid-cols-[1fr_140px_72px] items-end gap-2.5">
            <label className="block text-[12px] font-semibold text-[#344054]">
              Location
              <div className="relative mt-1.5">
                <select
                  defaultValue=""
                  className="h-10 w-full appearance-none rounded-lg border border-[#E4E7EC] bg-white px-3 pr-8 text-[12px] text-[#667085] outline-none focus:border-[#0B84F3]"
                >
                  <option value="" disabled>
                    Ife Central
                  </option>
                  <option value="Ife Central">Ife Central</option>
                  <option value="Ife East">Ife East</option>
                  <option value="Ikeja">Ikeja</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
              </div>
            </label>

            <label className="block text-[12px] font-semibold text-[#344054]">
              Prices
              <input
                type="text"
                placeholder="N1250"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#E4E7EC] px-3 text-[12px] text-[#101828] placeholder:text-[#98A2B3] outline-none focus:border-[#0B84F3]"
              />
            </label>

            <button
              type="button"
              className="h-10 rounded-lg bg-[#0B84F3] text-[12px] font-bold text-white transition hover:bg-[#0973d6]"
            >
              Add
            </button>
          </div>

          <button
            type="button"
            className="mt-6 h-11 w-full rounded-lg bg-[#0B84F3] text-[13px] font-bold text-white transition hover:bg-[#0973d6]"
          >
            Save Ordering Options
          </button>
        </div>
      </section>
    </div>
  );
}