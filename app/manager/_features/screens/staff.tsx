"use client";

import React, { useEffect, useState } from "react";
import { DataTable } from "@/components";
import { Trash2, Copy, Check, DotIcon, MoreVertical, X } from "lucide-react";

interface StaffMember {
  id: number;
  name: string;
}

export default function ManagerStaffPage(): React.ReactElement {
  const [staff, setStaff] = useState<StaffMember[]>(() =>
    Array.from({ length: 10 }, (_, index) => ({
      id: index + 1,
      name: "Adaji Smart",
    })),
  );
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [staffToRemove, setStaffToRemove] = useState<StaffMember | null>(null);
  const [copied, setCopied] = useState(false);

  const inviteLink = "https://www.thefeast.com/waiter/u...";

  useEffect(() => {
    if (openMenuId === null) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setOpenMenuId(null);
    };
    const handleClickOutside = (): void => setOpenMenuId(null);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("click", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("click", handleClickOutside);
    };
  }, [openMenuId]);

  const handleCopyLink = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard permissions are blocked
    }
  };

  const handleConfirmRemove = (): void => {
    if (!staffToRemove) return;
    setStaff((prev) => prev.filter((member) => member.id !== staffToRemove.id));
    setStaffToRemove(null);
  };

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_400px]">
        <section className="min-w-0 overflow-visible rounded-lg border border-[#EDF0F4] bg-white">
          <DataTable
            label="Staff"
            showPagination={false}
            rowClassName="h-[54px] text-[16px] text-black"
            headerClassName="bg-[#FAFBFC] text-[14px] font-bold text-[#000]"
            rows={staff}
            rowKey={(member) => member.id}
            columns={[
              {
                header: "Staff",
                cell: (member) => (
                  <div className="flex items-center gap-2 text-[#6B7280]">
                    <span>{member.id}</span>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#DDEBFB] text-[#0084FF]">
                      {member.name[0]}
                    </span>
                    {member.name}
                  </div>
                ),
              },
              { header: "Daily orders", cell: () => "134 orders" },
              { header: "Avg completion time", cell: () => "4 mins" },
              { header: "Total orders completed", cell: () => "1529 completed" },
              {
                header: "Current status",
                cell: () => (
                  <div className="inline-flex items-center gap-1 rounded-full bg-[#FFF5E3] px-2 py-1 text-[14px] font-medium text-[#E9A23B]">
                    <DotIcon className="h-8 w-8 shrink-0" />
                    <span>away</span>
                  </div>
                ),
              },
              {
                header: "Action",
                cell: (member) => {
                  const isOpen = openMenuId === member.id;
                  return (
                    <div
                      className="relative flex justify-end"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <button
                        type="button"
                        aria-haspopup="menu"
                        aria-expanded={isOpen}
                        aria-label={`Actions for ${member.name}`}
                        onClick={() =>
                          setOpenMenuId((prev) =>
                            prev === member.id ? null : member.id,
                          )
                        }
                        className="grid h-8 w-8 place-items-center rounded-md text-[#667085] hover:bg-[#F2F4F7] hover:text-[#101828]"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>

                      {isOpen && (
                        <div
                          role="menu"
                          className="absolute top-9 right-0 z-30 w-40 rounded-lg border border-[#EAECF0] bg-white py-1 shadow-lg"
                        >
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setOpenMenuId(null);
                              setStaffToRemove(member);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-[#F24A73] hover:bg-[#FFF1F4]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove staff
                          </button>
                        </div>
                      )}
                    </div>
                  );
                },
              },
            ]}
          />
        </section>

        <aside className="h-fit rounded-lg border border-[#EDF0F4] bg-white p-3">
          <h2 className="text-[16px] font-extrabold text-[#344054]">
            Add new staff
          </h2>
          <div className="mt-4">
            <p className="text-[16px] font-bold text-[#344054]">
              Staff Invite link
            </p>
            <p className="mt-1 text-[16px] leading-4 text-[#98A2B3]">
              Share this link with your team members so they can register and
              automatically join your branch.
            </p>
            <div className="mt-3 truncate rounded-md bg-[#FAFBFC] px-2 py-2 text-[18px] text-[#98A2B3]">
              {inviteLink}
            </div>
            <button
              type="button"
              onClick={handleCopyLink}
              className="mt-2 flex h-8 w-full items-center justify-center gap-2 rounded-md bg-[#0084FF] text-[14px] font-bold text-white hover:bg-[#0073E6]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copy link
                </>
              )}
            </button>
          </div>
        </aside>
      </div>

      {staffToRemove && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A33]/75 p-4">
          <div className="w-full max-w-xs rounded-xl bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#101828]">Remove staff</h3>
              <button
                type="button"
                onClick={() => setStaffToRemove(null)}
                className="text-[#98A2B3] hover:text-[#475467]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs text-[#667085]">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-[#101828]">
                {staffToRemove.name} (#{staffToRemove.id})
              </span>{" "}
              from this branch?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setStaffToRemove(null)}
                className="h-9 rounded-lg border border-[#D0D5DD] px-3.5 text-xs font-semibold text-[#344054] hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmRemove}
                className="h-9 rounded-lg bg-[#F24A73] px-3.5 text-xs font-semibold text-white hover:bg-[#D93860]"
              >
                Remove staff
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}