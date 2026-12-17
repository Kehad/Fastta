"use client";

import React from "react";
import { Plus } from "lucide-react";

export default function ManagerSettingsPage(): React.ReactElement {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
      <section className="space-y-4">
        <div className="rounded-lg border border-[#EDF0F4] bg-white p-4">
          <h2 className="text-[10px] font-extrabold text-[#344054]">Store Profile</h2>
          <div className="mt-3 border-t border-[#F0F2F5] pt-3">
            <h3 className="text-[9px] font-bold text-[#344054]">Store Profile</h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <label className="text-[8px] font-bold text-[#667085]">Restaurant Name<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="e.g. The Feasts" /></label>
              <label className="text-[8px] font-bold text-[#667085]">Tagline<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="e.g. African meal restaurant" /></label>
              <label className="text-[8px] font-bold text-[#667085]">Restaurant Email<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="e.g. email@restaurant.com" /></label>
              <label className="text-[8px] font-bold text-[#667085]">Brand Color<div className="mt-1 flex h-8 items-center gap-2 rounded-md border border-[#E7EBF0] px-2"><span className="h-4 w-4 rounded-sm bg-[#0084FF]" /><span className="text-[8px] text-[#667085]">#FF9800</span></div></label>
            </div>
            <button type="button" className="mt-4 h-8 w-full rounded-md bg-[#0084FF] text-[9px] font-bold text-white">Save Profile</button>
          </div>
        </div>

        <div className="rounded-lg border border-[#EDF0F4] bg-white p-4">
          <h2 className="text-[10px] font-extrabold text-[#344054]">Checkout Options</h2>
          <div className="mt-3 space-y-3 border-t border-[#F0F2F5] pt-3">
            {[
              ["Dine in", "Take orders with dine-in and table features", true],
              ["Take away", "Allow customers to place take-away orders", true],
              ["Delivery", "Delivery and rider supported", false],
            ].map(([title, description, checked]) => (
              <label key={String(title)} className="flex items-start gap-2 text-[8px]"><input type="checkbox" defaultChecked={Boolean(checked)} className="mt-0.5" /><span><span className="block font-bold text-[#344054]">{title}</span><span className="mt-1 block text-[#98A2B3]">{description}</span></span></label>
            ))}
            <div className="grid grid-cols-[1fr_120px_70px] gap-2 border-t border-[#F0F2F5] pt-3 text-[8px]"><span className="font-bold text-[#667085]">Location</span><span>Radius</span><span></span><input className="h-8 rounded-md border border-[#E7EBF0] px-2 outline-none" placeholder="Ikeja" /><input className="h-8 rounded-md border border-[#E7EBF0] px-2 outline-none" placeholder="12km" /><button type="button" className="h-8 rounded-md bg-[#0084FF] text-white"><Plus className="mx-auto h-3 w-3" /></button></div>
          </div>
          <button type="button" className="mt-4 h-8 w-full rounded-md bg-[#0084FF] text-[9px] font-bold text-white">Save Ordering Options</button>
        </div>
      </section>

      <aside className="h-fit rounded-lg border border-[#EDF0F4] bg-white p-3">
        <h2 className="text-[10px] font-extrabold text-[#344054]">Customer Support</h2>
        <div className="mt-3 rounded-md border border-[#EDF0F4] p-3">
          <label className="block text-[8px] font-bold text-[#667085]">Name<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="Name" /></label>
          <label className="mt-3 block text-[8px] font-bold text-[#667085]">Message<textarea className="mt-1 h-16 w-full resize-none rounded-md border border-[#E7EBF0] p-2 text-[8px] outline-none" placeholder="Let us know how we can help you" /></label>
          <button type="button" className="mt-3 h-8 w-full rounded-md bg-[#0084FF] text-[8px] font-bold text-white">Send Message</button>
        </div>
      </aside>
    </div>
  );
}
