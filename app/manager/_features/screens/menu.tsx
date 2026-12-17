"use client";

import React, { useState } from "react";
import { mockMenuItems } from "@customer/data/mockData";
import { MenuItem } from "@customer/types";
import { Grid2X2, List, Plus, MoreHorizontal, Upload, X, GripVertical, Pencil, Copy, Trash2 } from "lucide-react";

export default function ManagerMenuPage(): React.ReactElement {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Popular (24)");
  const [view, setView] = useState<"grid" | "list">("list");
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [availableIds, setAvailableIds] = useState(() => new Set(mockMenuItems.map((item) => item.id)));
  const categoryTabs = ["Popular (24)", "Categories (8)", "All", "Available (16)", "Out of stock (4)"];

  const items: MenuItem[] = Array.from({ length: 10 }, (_, index) => ({
    ...mockMenuItems[index % mockMenuItems.length],
    id: `menu-${index + 1}`,
  }));

  const visibleItems = items.filter((item) => {
    const query = search.trim().toLowerCase();
    return query === "" || item.name.toLowerCase().includes(query);
  });

  const toggleAvailability = (itemId: string): void => setAvailableIds((previous) => {
    const next = new Set(previous);
    next.has(itemId) ? next.delete(itemId) : next.add(itemId);
    return next;
  });

  const categoryRows = [
    ["Rice & Mains", "24", "10"],
    ["Swallow", "24", "10"],
    ["Drinks", "24", "10"],
    ["Sides", "24", "10"],
    ["Pastries", "24", "10"],
    ["Grills", "24", "10"],
  ];

  return (
    <>
      {category === "Categories (8)" ? (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
          <section className="min-w-0 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setCategory("Popular (24)")} className="h-7 rounded-md border border-[#E7EBF0] bg-white px-2.5 text-[8px] font-bold text-[#667085]">Items (42)</button>
                <button type="button" className="h-7 rounded-md bg-[#0084FF] px-2.5 text-[8px] font-bold text-white">Categories (8)</button>
              </div>
              <button type="button" onClick={() => setShowCategoryModal(true)} className="flex h-7 items-center gap-1 rounded-md bg-[#0084FF] px-2.5 text-[8px] font-bold text-white"><Plus className="h-3 w-3" />Add new category</button>
            </div>

            <section className="overflow-hidden rounded-lg border border-[#EDF0F4] bg-white">
              <div className="flex h-10 items-center px-3"><h2 className="text-[9px] font-extrabold text-[#344054]">All categories (24)</h2></div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                  <thead className="border-b border-[#EDF0F4] text-[8px] font-bold text-[#98A2B3]"><tr className="h-9"><th className="px-3">Category</th><th>Number of items</th><th>Number of available items</th><th>Availability</th><th className="w-16 text-right">Action</th></tr></thead>
                  <tbody className="divide-y divide-[#F0F2F5]">
                    {categoryRows.map((row, index) => (
                      <tr key={row[0]} className="h-[54px] text-[9px] text-[#667085]">
                        <td className="px-3"><div className="flex items-center gap-2"><GripVertical className="h-3 w-3 text-[#98A2B3]" /><span className="font-bold text-[#344054]">{row[0]}</span></div></td>
                        <td>{row[1]}</td>
                        <td>{row[2]}</td>
                        <td><button type="button" role="switch" aria-checked={index !== 5} className={`relative h-5 w-9 rounded-full ${index !== 5 ? "bg-[#169B61]" : "bg-[#CBD2DA]"}`}><span className={`absolute top-1 h-3 w-3 rounded-full bg-white transition-transform ${index !== 5 ? "translate-x-[18px]" : "translate-x-1"}`} /></button></td>
                        <td><div className="flex justify-end px-3"><button type="button" className="text-[8px] font-bold text-[#667085]">Edit</button><MoreHorizontal className="ml-3 h-3.5 w-3.5 text-[#98A2B3]" /></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex h-9 items-center justify-between border-t border-[#F0F2F5] px-3 text-[8px] text-[#98A2B3]"><span>Page 1 of 12</span><div className="flex items-center gap-3"><span>‹</span><span>›</span></div></div>
            </section>
          </section>

          <aside className="h-fit rounded-lg border border-[#EDF0F4] bg-white p-3">
            <h2 className="text-[10px] font-extrabold text-[#344054]">Create new category</h2>
            <label className="mt-3 block text-[8px] font-bold text-[#667085]">Category Name<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="E.g. Swallow" /></label>
            <button type="button" className="mt-4 h-8 w-full rounded-md bg-[#0084FF] text-[9px] font-bold text-white">Create Category</button>
          </aside>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
          <section className="min-w-0 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {categoryTabs.map((itemCategory) => (
                  <button key={itemCategory} type="button" onClick={() => setCategory(itemCategory)} className={`h-7 rounded-md px-2.5 text-[8px] font-bold ${category === itemCategory ? "bg-[#0084FF] text-white" : "border border-[#E7EBF0] bg-white text-[#667085]"}`}>{itemCategory}</button>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" aria-label="List view" onClick={() => setView("list")} className={`grid h-7 w-7 place-items-center rounded-md border ${view === "list" ? "border-[#0084FF] bg-[#0084FF] text-white" : "border-[#E7EBF0] bg-white text-[#667085]"}`}><List className="h-3 w-3" /></button>
                <button type="button" aria-label="Grid view" onClick={() => setView("grid")} className={`grid h-7 w-7 place-items-center rounded-md border ${view === "grid" ? "border-[#0084FF] bg-[#0084FF] text-white" : "border-[#E7EBF0] bg-white text-[#667085]"}`}><Grid2X2 className="h-3 w-3" /></button>
                <button type="button" className="flex h-7 items-center gap-1 rounded-md bg-[#0084FF] px-2.5 text-[8px] font-bold text-white"><Plus className="h-3 w-3" />Add new item</button>
              </div>
            </div>

            {view === "list" ? (
              <section className="overflow-hidden rounded-lg border border-[#EDF0F4] bg-white"><div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left"><thead className="border-b border-[#EDF0F4] text-[8px] font-bold text-[#98A2B3]"><tr className="h-9"><th className="px-3">Item</th><th>Category</th><th>Price</th><th>Availability</th><th className="w-16 text-right">Action</th></tr></thead><tbody className="divide-y divide-[#F0F2F5]">{visibleItems.map((item, index) => { const isAvailable = availableIds.has(item.id); return <tr key={item.id} className="h-[54px] text-[9px] text-[#667085]"><td className="px-3"><div className="flex items-center gap-2"><span className="w-3 text-[#98A2B3]">{String(index + 1).padStart(2, "0")}</span><img src={item.image} alt="" className="h-7 w-7 rounded-md object-cover" /><span className="font-bold text-[#344054]">Jollof Rice</span></div></td><td>Rice &amp; Mains</td><td className="font-black text-[#344054]">₦12,800</td><td><button type="button" role="switch" aria-checked={isAvailable} onClick={() => toggleAvailability(item.id)} className={`relative h-5 w-9 rounded-full ${isAvailable ? "bg-[#169B61]" : "bg-[#F59E0B]"}`}><span className={`absolute top-1 h-3 w-3 rounded-full bg-white transition-transform ${isAvailable ? "translate-x-[18px]" : "translate-x-1"}`} /></button></td><td><div className="flex justify-end gap-3 px-3"><button type="button" className="text-[8px] font-bold text-[#667085]">Edit</button><MoreHorizontal className="h-3.5 w-3.5 text-[#98A2B3]" /></div></td></tr>; })}</tbody></table></div><div className="flex h-9 items-center justify-between border-t border-[#F0F2F5] px-3 text-[8px] text-[#98A2B3]"><span>Page 1 of 12</span><div className="flex items-center gap-3"><span>‹</span><span>›</span></div></div></section>
            ) : (
              <section className="overflow-hidden rounded-lg border border-[#EDF0F4] bg-white p-3"><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">{visibleItems.map((item) => { const isAvailable = availableIds.has(item.id); return <article key={item.id} className="overflow-hidden rounded-lg border border-[#EDF0F4] bg-white"><img src={item.image} alt={item.name} className="h-24 w-full object-cover" /><div className="p-2.5"><div className="flex items-start justify-between"><p className="text-[9px] font-extrabold text-[#344054]">Jollof rice</p><MoreHorizontal className="h-3 w-3 text-[#98A2B3]" /></div><p className="mt-1 text-[8px] text-[#98A2B3]">Rice &amp; Mains</p><div className="mt-3 flex justify-between"><span className="text-[9px] font-black">₦12,800</span><button type="button" role="switch" aria-checked={isAvailable} onClick={() => toggleAvailability(item.id)} className={`relative h-5 w-9 rounded-full ${isAvailable ? "bg-[#169B61]" : "bg-[#CBD2DA]"}`}><span className={`absolute top-1 h-3 w-3 rounded-full bg-white ${isAvailable ? "translate-x-[18px]" : "translate-x-1"}`} /></button></div></div></article>; })}</div></section>
            )}
          </section>
          <aside className="rounded-lg border border-[#EDF0F4] bg-white p-3"><h2 className="text-[10px] font-extrabold text-[#344054]">Add food item</h2><div className="mt-3 flex h-16 items-center justify-center rounded-md border border-dashed border-[#E0E5EB] bg-[#FAFBFC]"><div><Upload className="mx-auto h-4 w-4 text-[#0084FF]" /><p className="mt-1 text-[7px] font-bold text-[#0084FF]">Upload food photo</p></div></div><label className="mt-3 block text-[8px] font-bold text-[#667085]">Item Name<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="Jollof Rice" /></label><label className="mt-3 block text-[8px] font-bold text-[#667085]">Category<select className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] bg-white px-2 text-[8px] outline-none"><option>Swallow</option><option>Rice &amp; Mains</option></select></label><label className="mt-3 block text-[8px] font-bold text-[#667085]">Description<textarea className="mt-1 h-16 w-full resize-none rounded-md border border-[#E7EBF0] p-2 text-[8px] outline-none" placeholder="e.g. Soft and fluffy" /></label><label className="mt-3 block text-[8px] font-bold text-[#667085]">Plate Type<select className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] bg-white px-2 text-[8px] outline-none"><option>Jollof (Default)</option></select></label><label className="mt-3 block text-[8px] font-bold text-[#667085]">Price ₦<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="e.g. 4500" /></label><button type="button" className="mt-4 h-8 w-full rounded-md bg-[#0084FF] text-[9px] font-bold text-white">Add to Menu</button></aside>
        </div>
      )}

      {showCategoryModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A33]/75">
          <div className="w-[210px] rounded-lg bg-white p-3 shadow-2xl">
            <div className="flex items-center justify-between"><h2 className="text-[9px] font-extrabold text-[#344054]">Create new category</h2><button type="button" onClick={() => setShowCategoryModal(false)} className="text-[#98A2B3]"><X className="h-3 w-3" /></button></div>
            <label className="mt-3 block text-[7px] font-bold text-[#667085]">Category Name<input className="mt-1 h-8 w-full rounded-md border border-[#E7EBF0] px-2 text-[8px] outline-none" placeholder="E.g. Swallow" /></label>
            <button type="button" onClick={() => setShowCategoryModal(false)} className="mt-3 h-8 w-full rounded-md bg-[#0084FF] text-[8px] font-bold text-white">Create Category</button>
          </div>
        </div>
      ) : null}
    </>
  );
}
