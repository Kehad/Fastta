"use client";

import React from "react";
import { LogOut, Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { setRiderOnline } from "@/store/riderSlice";

export default function RiderProfilePage(): React.ReactElement {
  const dispatch = useDispatch<AppDispatch>();
  const { profile, isOnline } = useSelector((state: RootState) => state.rider);

  return (
    <div className="min-h-full px-3 pt-3 pb-4">
      <header className="mb-3"><p className="text-[10px] font-semibold text-ink-muted">Account</p><h1 className="text-base font-extrabold text-ink">Profile</h1></header>
      <section className="rounded-lg bg-surface p-4 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-lg font-black text-white">{profile.name.split(" ").map((part) => part[0]).join("")}</div>
        <h2 className="mt-3 text-sm font-extrabold text-ink">{profile.name}</h2>
        <p className="mt-1 flex items-center justify-center gap-1 text-[11px] font-bold text-ink-muted"><Star className="h-3.5 w-3.5 fill-warning text-warning" />{profile.rating} rating</p>
      </section>
      <section className="mt-3 space-y-3 rounded-lg bg-surface p-4">
        <div className="flex items-center justify-between"><span className="text-[11px] text-ink-muted">Phone</span><span className="text-[11px] font-bold text-ink">{profile.phone}</span></div>
        <div className="flex items-center justify-between"><span className="text-[11px] text-ink-muted">Vehicle</span><span className="text-[11px] font-bold text-ink">{profile.vehicle}</span></div>
        <div className="flex items-center justify-between"><span className="text-[11px] text-ink-muted">Plate number</span><span className="text-[11px] font-bold text-ink">{profile.plateNumber}</span></div>
      </section>
      <button type="button" onClick={() => dispatch(setRiderOnline(!isOnline))} className="mt-3 h-11 w-full rounded-lg bg-primary text-[12px] font-bold text-white">{isOnline ? "Go offline" : "Go online"}</button>
      <button type="button" className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-brand-border/70 bg-surface text-[12px] font-bold text-magenta"><LogOut className="h-4 w-4" />Sign out</button>
    </div>
  );
}
