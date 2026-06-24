import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import BranchManagerStaffClient from "@/components/BranchManagerStaffClient";

export default async function StaffPage({ params }: { params: { branchId: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  let currentUserRole = "staff";

  // Check if user is branch manager or org owner
  const { data: staffData } = await supabase
    .from("staff")
    .select("role")
    .eq("id", user.id)
    .eq("branch_id", params.branchId)
    .maybeSingle();

  if (staffData) {
    currentUserRole = staffData.role;
  } else {
    // Check if they are org owner
    const { data: branchData } = await supabase
      .from("locations")
      .select("business_id")
      .eq("id", params.branchId)
      .single();
      
    if (branchData) {
      const { data: orgData } = await supabase
        .from("businesses")
        .select("owner_id")
        .eq("id", branchData.business_id)
        .single();
        
      if (orgData && orgData.owner_id === user.id) {
        currentUserRole = "org_owner";
      }
    }
  }

  // Fetch branch data for invite code
  const { data: branch } = await supabase
    .from("locations")
    .select("staff_invite_code")
    .eq("id", params.branchId)
    .single();

  // Fetch staff list
  const { data: staffList } = await supabase
    .from("staff")
    .select("*")
    .eq("branch_id", params.branchId)
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col h-full bg-[#FAFAFC]">
      <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)] bg-white">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Staff & Roles</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your team and their permissions.</p>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6 max-w-4xl mx-auto w-full">
        <BranchManagerStaffClient 
          branchId={params.branchId}
          initialInviteCode={branch?.staff_invite_code || null}
          initialStaff={staffList || []}
          currentUserRole={currentUserRole}
        />
      </div>
    </div>
  );
}
