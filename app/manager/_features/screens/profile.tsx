"use client";

import React from "react";
import { Upload } from "lucide-react";

export default function ManagerProfilePage(): React.ReactElement {
  return (
    <div>
      <h2 className="mb-3 text-[10px] font-extrabold text-[#344054]">Add food item</h2>
      <section className="w-[260px] rounded-lg border border-[#EDF0F4] bg-white p-3">
        <div className="flex h-24 flex-col items-center justify-center rounded-md border border-dashed border-[#E7EBF0] text-center">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-[#EBF5FF]"><Upload className="h-4 w-4 text-[#0084FF]" /></div>
          <p className="mt-2 text-[8px] font-bold text-[#344054]">Upload Profile Image</p>
          <p className="mt-1 text-[7px] text-[#98A2B3]">Drop or Upload Max 25MB</p>
          <button type="button" className="mt-2 h-6 rounded-md bg-[#F24A73] px-2 text-[7px] font-bold text-white">Choose File</button>
        </div>

        <label className="mt-3 block text-[8px] font-bold text-[#667085]">Full Name<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="Temi Tiami" /></label>
        <label className="mt-3 block text-[8px] font-bold text-[#667085]">Email Address<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="e.g. temitemi@gmail.com" /></label>
        <label className="mt-3 block text-[8px] font-bold text-[#667085]">Phone number<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="0909090122" /></label>
        <label className="mt-3 block text-[8px] font-bold text-[#667085]">Password<input type="password" className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="********" /></label>
        <label className="mt-3 block text-[8px] font-bold text-[#667085]">Confirm Password<input type="password" className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="********" /></label>
        <button type="button" className="mt-4 h-8 w-full rounded-md bg-[#0084FF] text-[9px] font-bold text-white">Save profile</button>
      </section>
    </div>
  );
}
