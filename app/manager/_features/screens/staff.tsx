"use client";

import React from "react";
import { MoreHorizontal, Trash2, Copy } from "lucide-react";

export default function ManagerStaffPage(): React.ReactElement {
  const staff = Array.from({ length: 10 }, (_, index) => ({
    id: index + 1,
    name: "A Adaji Smart",
  }));

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
      <section className="overflow-hidden rounded-lg border border-[#EDF0F4] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-[#FAFBFC] text-[8px] font-bold text-[#98A2B3]">
              <tr className="h-9">
                <th className="px-3">Staff</th>
                <th>Daily Orders</th>
                <th>Avg Completion time</th>
                <th>Total Orders Completed</th>
                <th>Current status</th>
                <th className="w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {staff.map((member) => (
                <tr key={member.id} className="h-[54px] text-[9px] text-[#667085]">
                  <td className="px-3"><div className="flex items-center gap-2"><span className="w-3 text-[8px] text-[#98A2B3]">{member.id}</span><span className="grid h-5 w-5 place-items-center rounded-full bg-[#DDEBFB] text-[8px] font-bold text-[#0084FF]">A</span><span className="font-medium text-[#344054]">Adaji Smart</span></div></td>
                  <td className="font-medium text-[#344054]">134 orders</td>
                  <td className="font-medium text-[#344054]">4 mins</td>
                  <td className="font-medium text-[#344054]">1529 completed</td>
                  <td><span className="inline-flex h-5 items-center rounded-full bg-[#FFF3D6] px-2 text-[7px] font-bold text-[#C58A20]">● away</span></td>
                  <td><MoreHorizontal className="h-3.5 w-3.5 text-[#98A2B3]" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <aside className="h-fit rounded-lg border border-[#EDF0F4] bg-white p-3">
        <h2 className="text-[10px] font-extrabold text-[#344054]">Add new staff</h2>
        <div className="mt-4">
          <p className="text-[9px] font-bold text-[#344054]">Staff Invite link</p>
          <p className="mt-1 text-[8px] leading-4 text-[#98A2B3]">Share this link with your team members so they can register and automatically join your branch.</p>
          <div className="mt-3 truncate rounded-md bg-[#FAFBFC] px-2 py-2 text-[8px] text-[#98A2B3]">https://www.thefeast.com/waiter/u...</div>
          <button type="button" className="mt-2 flex h-8 w-full items-center justify-center gap-2 rounded-md bg-[#0084FF] text-[8px] font-bold text-white"><Copy className="h-3 w-3" />Copy link</button>
        </div>
        <button type="button" className="mt-32 flex h-8 w-full items-center justify-center gap-1 rounded-md border border-[#F7C7D2] text-[8px] font-bold text-[#F24A73]"><Trash2 className="h-3 w-3" />Remove staff</button>
      </aside>
    </div>
  );
}
