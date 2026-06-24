"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Location {
  id: string;
  name: string;
  slug: string;
  created_at: string;
  enable_queue?: boolean;
  total_orders?: number;
  active_hours?: string;
}

interface Props {
  businessId: string;
  initialBranches: Location[];
}

export default function BranchManagerClient({ businessId, initialBranches }: Props) {
  const [branches, setBranches] = useState(initialBranches);
  const [isAdding, setIsAdding] = useState(false);
  const [newBranchName, setNewBranchName] = useState("");
  const [newBranchSlug, setNewBranchSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  
  const supabase = createClient();
  const router = useRouter();

  const handleSlugify = (name: string) => {
    setNewBranchName(name);
    setNewBranchSlug(name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
  };

  const handleCreateBranch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBranchName.trim() || !newBranchSlug.trim()) return;

    setLoading(true);
    setErrorMsg("");

    const { data, error } = await supabase
      .from("locations")
      .insert({
        business_id: businessId,
        name: newBranchName.trim(),
        slug: newBranchSlug.trim(),
      })
      .select()
      .single();

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
      return;
    }

    setBranches(prev => [{ ...data, total_orders: 0, active_hours: "Active Now" }, ...prev]);
    setNewBranchName("");
    setNewBranchSlug("");
    setIsAdding(false);
    setLoading(false);
    router.refresh();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)]">All Branches</h2>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2 bg-[var(--color-brand)] text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
        >
          {isAdding ? "Cancel" : "+ Add Branch"}
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-2xl border border-[var(--color-border)] mb-6 shadow-sm">
          <h3 className="text-md font-bold text-[var(--color-text-primary)] mb-4">Create New Branch</h3>
          <form onSubmit={handleCreateBranch} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-1">Branch Name</label>
              <input
                type="text"
                required
                value={newBranchName}
                onChange={(e) => handleSlugify(e.target.value)}
                placeholder="e.g. Downtown Location"
                className="w-full p-3 rounded-xl border border-[var(--color-border)] bg-[#FAFAFC]"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[var(--color-text-secondary)] mb-1">Store URL Slug</label>
              <div className="flex items-center">
                <input
                  type="text"
                  required
                  value={newBranchSlug}
                  onChange={(e) => setNewBranchSlug(e.target.value)}
                  placeholder="downtown"
                  className="flex-1 p-3 rounded-l-xl border border-[var(--color-border)] border-r-0 bg-[#FAFAFC]"
                />
                <div className="p-3 bg-[#F0F0F2] border border-[var(--color-border)] rounded-r-xl text-[var(--color-text-tertiary)] font-medium">
                  .fastta.com
                </div>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600">
                {errorMsg}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full p-3 bg-[var(--color-brand)] text-white font-semibold rounded-xl disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Branch"}
            </button>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[var(--color-border)] overflow-hidden shadow-sm">
        {branches.length === 0 ? (
          <div className="p-12 text-center text-[var(--color-text-tertiary)]">
            No branches found. Create your first location to get started.
          </div>
        ) : (
          <div className="divide-y divide-[var(--color-border)]">
            {branches.map((branch) => (
              <div key={branch.id} className="p-5 flex items-center justify-between hover:bg-[#FAFAFC] transition-colors">
                <div>
                  <h3 className="text-[15px] font-bold text-[var(--color-text-primary)]">{branch.name}</h3>
                  <div className="text-[12px] text-[var(--color-text-tertiary)] mt-1 flex items-center gap-3">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> {branch.active_hours || "Active Now"}</span>
                    <span>•</span>
                    <span>{branch.total_orders || 0} Orders</span>
                    <span>•</span>
                    <span>{branch.slug}.fastta.com</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Link 
                    href={`/dashboard/org/branches/${branch.id}/staff`}
                    className="px-4 py-2 bg-[#F0F0F2] text-[var(--color-text-secondary)] text-[13px] font-bold rounded-lg hover:bg-[#EAEAEA] transition-colors"
                  >
                    Manage Staff
                  </Link>
                  <Link 
                    href={`/dashboard/branch/${branch.id}`}
                    className="px-4 py-2 bg-[var(--color-brand-light)] text-[var(--color-brand)] text-[13px] font-bold rounded-lg hover:opacity-80 transition-opacity"
                  >
                    Enter Dashboard →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
