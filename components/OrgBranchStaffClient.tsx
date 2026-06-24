"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Staff {
  id: string;
  name: string;
  role: string;
  created_at: string;
}

interface Props {
  branchId: string;
  branchName: string;
  initialInviteCode: string | null;
  initialStaff: Staff[];
}

export default function OrgBranchStaffClient({ branchId, branchName, initialInviteCode, initialStaff }: Props) {
  const [staff, setStaff] = useState(initialStaff);
  const [inviteCode, setInviteCode] = useState(initialInviteCode);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  
  const supabase = createClient();
  const router = useRouter();

  const handleGenerateCode = async () => {
    setLoading(true);
    setErrorMsg("");
    const newCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    
    const { error } = await supabase
      .from("locations")
      .update({ staff_invite_code: newCode })
      .eq("id", branchId);
      
    if (!error) {
      setInviteCode(newCode);
      router.refresh();
    } else {
      setErrorMsg(error.message);
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    if (inviteCode) {
      navigator.clipboard.writeText(inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleChangeRole = async (staffId: string, currentRole: string) => {
    const newRole = currentRole === "branch_manager" ? "staff" : "branch_manager";
    const { error } = await supabase
      .from("staff")
      .update({ role: newRole })
      .eq("id", staffId);

    if (!error) {
      setStaff(staff.map(s => s.id === staffId ? { ...s, role: newRole } : s));
      router.refresh();
    } else {
      alert("Failed to update role: " + error.message);
    }
  };

  const handleRemoveStaff = async (staffId: string) => {
    if (!confirm("Are you sure you want to remove this staff member from the branch?")) return;
    
    const { error } = await supabase
      .from("staff")
      .delete()
      .eq("id", staffId);

    if (!error) {
      setStaff(staff.filter(s => s.id !== staffId));
      router.refresh();
    } else {
      alert("Failed to remove staff: " + error.message);
    }
  };

  return (
    <div>
      <Link href="/dashboard/org/branches" className="text-sm font-semibold text-[var(--color-brand)] mb-6 inline-block hover:underline">
        ← Back to Branches
      </Link>

      {/* Invite Code Section */}
      <div className="bg-white p-6 rounded-2xl border border-[var(--color-border)] mb-8 shadow-sm">
        <h3 className="text-md font-bold text-[var(--color-text-primary)] mb-2">Branch Invite Code</h3>
        <p className="text-[13px] text-[var(--color-text-secondary)] mb-6">
          Share this code with workers so they can register and automatically join <strong>{branchName}</strong>. You can change their roles below after they join.
        </p>

        <div className="flex gap-3 items-center mb-4">
          <div className="flex-1 p-3 bg-[#F5F5F7] rounded-xl border border-[#EAEAEA] text-[16px] font-bold text-center tracking-widest text-[#111]">
            {inviteCode || "No code generated"}
          </div>
          {inviteCode && (
            <button 
              onClick={copyToClipboard}
              className="px-6 py-3 bg-[var(--color-brand)] text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              {copied ? "Copied!" : "Copy Code"}
            </button>
          )}
        </div>
        
        <button 
          onClick={handleGenerateCode}
          disabled={loading}
          className="text-sm font-semibold text-[var(--color-brand)] bg-transparent border border-[var(--color-brand)] px-4 py-2 rounded-lg hover:bg-[var(--color-brand-light)] transition-colors disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate New Code"}
        </button>

        {errorMsg && (
          <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600">
            {errorMsg}
          </div>
        )}
      </div>

      {/* Staff List Section */}
      <div className="bg-white rounded-2xl border border-[var(--color-border)] overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[var(--color-border)] bg-[#FAFAFC]">
          <h3 className="text-md font-bold text-[var(--color-text-primary)]">Branch Staff</h3>
        </div>
        
        {staff.length === 0 ? (
          <div className="p-12 text-center text-[var(--color-text-tertiary)]">
            No staff members have joined this branch yet.
          </div>
        ) : (
          <div className="divide-y divide-[var(--color-border)]">
            {staff.map((member) => (
              <div key={member.id} className="p-5 flex items-center justify-between hover:bg-[#FAFAFC] transition-colors">
                <div>
                  <h3 className="text-[15px] font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                    {member.name}
                    {member.role === "branch_manager" && (
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[11px] font-bold uppercase rounded-full tracking-wider border border-blue-100">
                        Manager
                      </span>
                    )}
                  </h3>
                  <div className="text-[12px] text-[var(--color-text-tertiary)] mt-1">
                    Joined {new Date(member.created_at).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleChangeRole(member.id, member.role)}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 text-[12px] font-semibold rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    {member.role === "branch_manager" ? "Make Staff" : "Make Manager"}
                  </button>
                  <button 
                    onClick={() => handleRemoveStaff(member.id)}
                    className="px-3 py-1.5 bg-red-50 text-red-600 text-[12px] font-semibold rounded-lg hover:bg-red-100 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
