"use client";

import React from "react";
import { Ellipsis } from "lucide-react";

export default function ManagerSalesPage(): React.ReactElement {
  const metrics = [
    ["Revenue", "₦124,000", "-5.2%"],
    ["Total orders", "420", "-1.7%"],
    ["Avg completion time", "14mins", "-3.8%"],
    ["Avg order value", "₦4,200", "+2.4%"],
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map(([label, value, trend]) => (
          <div key={label} className="min-h-[88px] rounded-lg border border-[#EDF0F4] bg-white p-3">
            <div className="flex items-start justify-between"><Ellipsis className="h-3.5 w-3.5 text-[#B2BAC7]" /><span className={`text-[7px] font-bold ${trend.startsWith("-") ? "text-[#F24A73]" : "text-[#169B61]"}`}>{trend}</span></div>
            <p className="mt-4 text-[9px] font-bold text-[#667085]">{label}</p>
            <div className="mt-2 flex items-end justify-between"><p className="text-[15px] font-black text-[#344054]">{value}</p><span className="text-[7px] text-[#98A2B3]">Today⌄</span></div>
          </div>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {["Revenue", "Orders"].map((title) => (
          <section key={title} className="rounded-lg border border-[#EDF0F4] bg-white p-3">
            <div className="flex items-center justify-between"><h2 className="text-[9px] font-extrabold text-[#344054]">{title} Trend</h2><button type="button" className="h-6 rounded-md border border-[#E7EBF0] px-2 text-[7px] text-[#667085]">Daily⌄</button></div>
            <div className="mt-3 h-20 border-b border-l border-dashed border-[#E5EAF0]">
              <svg viewBox="0 0 300 80" className="h-full w-full" preserveAspectRatio="none" aria-label={`${title} trend chart`}>
                <polyline points="0,58 18,48 36,55 54,44 72,50 90,36 108,42 126,28 144,34 162,25 180,31 198,20 216,26 234,17 252,24 270,12 300,18" fill="none" stroke="#0084FF" strokeWidth="2" />
                <polyline points="0,68 18,62 36,64 54,58 72,60 90,52 108,55 126,46 144,50 162,43 180,47 198,38 216,42 234,35 252,40 270,32 300,36" fill="none" stroke="#86C8F8" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="mt-2 flex justify-between text-[7px] text-[#98A2B3]"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
          </section>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-[220px_1fr_220px]">
        <section className="rounded-lg border border-[#EDF0F4] bg-white p-3">
          <h2 className="text-[9px] font-extrabold text-[#344054]">Daily Breakdown</h2>
          <p className="mt-1 text-[7px] text-[#98A2B3]">Revenue distribution across meal periods</p>
          <div className="mt-3 flex items-center justify-center">
            <div className="grid h-24 w-24 place-items-center rounded-full border-[14px] border-[#0084FF] border-r-[#F24A73] border-b-[#16A36A]"><div className="text-center"><p className="text-[12px] font-black text-[#344054]">₦124k</p><p className="text-[7px] text-[#98A2B3]">Total sales</p></div></div>
          </div>
          <div className="mt-3 space-y-1 text-[7px] text-[#667085]"><p>Breakfast <span className="float-right">₦32k</span></p><p>Lunch <span className="float-right">₦54k</span></p><p>Dinner <span className="float-right">₦38k</span></p></div>
        </section>

        <section className="rounded-lg border border-[#EDF0F4] bg-white p-3">
          <h2 className="text-[9px] font-extrabold text-[#344054]">Revenue</h2>
          <p className="mt-1 text-[7px] text-[#98A2B3]">Overview of revenue across payment channels</p>
          <div className="mt-5 grid h-24 place-items-center rounded-md border border-dashed border-[#E7EBF0] text-[8px] text-[#98A2B3]">Payment channel chart</div>
        </section>

        <section className="rounded-lg border border-[#EDF0F4] bg-white p-3">
          <h2 className="text-[9px] font-extrabold text-[#344054]">Insights</h2>
          <div className="mt-3 space-y-2">
            {["Peak hour: 12pm–2pm", "Top revenue: Jollof Rice", "Completion time improved"].map((item) => (
              <div key={item} className="rounded-md border border-[#EDF0F4] p-2"><p className="text-[8px] font-bold text-[#344054]">{item}</p></div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
